// Copyright (c) Microsoft Corporation. All rights reserved.
"use strict";
var path = require("path");
var fs = require("fs");
var Components = (function () {
function Components(environmentPaths, workingDirectory) {
this.environmentPaths = environmentPaths;
this.workingDirectory = workingDirectory;
this.cachedPaths = {};
}
Components.prototype.getComponentPath = function (componentName) {
var componentPath = this.cachedPaths[componentName];
if (!componentPath) {
componentPath = computePath(componentName, this.workingDirectory, this.environmentPaths);
this.cachedPaths[componentName] = componentPath;
}
return componentPath;
};
Components.prototype.getRelativeComponentPath = function (mainComponentName, relativeComponentName) {
var relativeComponentPath = this.cachedPaths[relativeComponentName];
if (!relativeComponentPath) {
relativeComponentPath = computeRelativePath(relativeComponentName, this.getComponentPath(mainComponentName));
this.cachedPaths[relativeComponentName] = relativeComponentPath;
}
return relativeComponentPath;
};
Object.defineProperty(Components.prototype, "bower", {
get: function () {
return getComponent(this.getComponentPath('bower'));
},
enumerable: true,
configurable: true
});
Object.defineProperty(Components.prototype, "bowerConfig", {
get: function () {
return getComponent(this.getRelativeComponentPath('bower', 'bower-config'));
},
enumerable: true,
configurable: true
});
Object.defineProperty(Components.prototype, "npm", {
get: function () {
return getComponent(this.getComponentPath('npm'));
},
enumerable: true,
configurable: true
});
Object.defineProperty(Components.prototype, "gulp", {
get: function () {
return getComponent(this.getComponentPath('gulp'));
},
enumerable: true,
configurable: true
});
return Components;
}());
function getComponent(componentPath) {
return require(componentPath);
}
function computePath(componentName, workingDirectory, environmentPaths) {
for (var index = 0; index < environmentPaths.length; index++) {
var environmentPath = path.resolve(workingDirectory, environmentPaths[index]);
var resultPath;
var cmdPath = path.join(environmentPath, componentName + '.cmd');
if (!fs.existsSync(cmdPath)) {
continue;
}
var dotBinPath = 'node_modules' + path.sep + '.bin';
if (environmentPath.indexOf(dotBinPath, environmentPath.length - dotBinPath.length) > 0) {
resultPath = path.resolve(environmentPath, '..', componentName);
if (fs.existsSync(resultPath)) {
return resultPath;
}
}
resultPath = path.join(environmentPath, 'node_modules', componentName);
if (fs.existsSync(resultPath)) {
return resultPath;
}
resultPath = path.join(environmentPath, componentName, 'node_modules', componentName);
if (fs.existsSync(resultPath)) {
return resultPath;
}
}
return componentName;
}
function computeRelativePath(componentName, workingPath) {
if (workingPath) {
try {
var packageJsonPath = path.join(workingPath, 'package.json');
if (fs.existsSync(packageJsonPath)) {
var packageJsonContent = '' + fs.readFileSync(packageJsonPath);
var packageJson = JSON.parse(packageJsonContent);
if (packageJson.main) {
var mainPath = path.join(workingPath, packageJson.main);
if (fs.lstatSync(mainPath).isDirectory()) {
workingPath = mainPath;
}
else if (fs.lstatSync(mainPath).isFile()) {
workingPath = path.dirname(mainPath);
}
}
}
}
catch (e) {
}
if (path.basename(workingPath) != 'node_modules') {
workingPath = path.join(workingPath, 'node_modules');
}
while (workingPath.length > 3) {
var resultPath = path.join(workingPath, componentName);
if (fs.existsSync(resultPath)) {
return resultPath;
}
workingPath = path.dirname(workingPath);
}
}
return componentName;
}
var workingDirectoryCache = {};
module.exports = function (workingDirectory) {
var components = workingDirectoryCache[workingDirectory];
if (!components) {
components = new Components(process.env['PATH'].split(';'), workingDirectory);
workingDirectoryCache[workingDirectory] = components;
}
return components;
};

// SIG // Begin signature block
// SIG // MIIoKwYJKoZIhvcNAQcCoIIoHDCCKBgCAQExDzANBglg
// SIG // hkgBZQMEAgEFADB3BgorBgEEAYI3AgEEoGkwZzAyBgor
// SIG // BgEEAYI3AgEeMCQCAQEEEBDgyQbOONQRoqMAEEvTUJAC
// SIG // AQACAQACAQACAQACAQAwMTANBglghkgBZQMEAgEFAAQg
// SIG // AG4ngMnpKBeWYmX/+q/lmtRjLC5uRmOn6aJXbfjbQJKg
// SIG // gg12MIIF9DCCA9ygAwIBAgITMwAABIVemewOWS/N1wAA
// SIG // AAAEhTANBgkqhkiG9w0BAQsFADB+MQswCQYDVQQGEwJV
// SIG // UzETMBEGA1UECBMKV2FzaGluZ3RvbjEQMA4GA1UEBxMH
// SIG // UmVkbW9uZDEeMBwGA1UEChMVTWljcm9zb2Z0IENvcnBv
// SIG // cmF0aW9uMSgwJgYDVQQDEx9NaWNyb3NvZnQgQ29kZSBT
// SIG // aWduaW5nIFBDQSAyMDExMB4XDTI1MDYxOTE4MjEzN1oX
// SIG // DTI2MDYxNzE4MjEzN1owdDELMAkGA1UEBhMCVVMxEzAR
// SIG // BgNVBAgTCldhc2hpbmd0b24xEDAOBgNVBAcTB1JlZG1v
// SIG // bmQxHjAcBgNVBAoTFU1pY3Jvc29mdCBDb3Jwb3JhdGlv
// SIG // bjEeMBwGA1UEAxMVTWljcm9zb2Z0IENvcnBvcmF0aW9u
// SIG // MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA
// SIG // wEpIdXKb7lKn26sXpXuywkhxGplTQXxROLmNRZBrAHVB
// SIG // f7546RNXZwA/bzDqsuWTuPSC4T+I4j/z9j5/WqPuUw7S
// SIG // pnEPqWXc2xu7eN8kVyQt5170xkK6KHT4vVEkIvayPtIM
// SIG // Ll0SgSCOy/pN5DJCi5ha7FlI84F1Qi2GumR+wQgCwHCV
// SIG // mU8Fj6Ik+B6akISXGCwe6X3rQFQngRFWQ/IrSkOkAOfy
// SIG // 0EfvV+nZUo+FcbWuCZ6cb4Eq5I1ws/rZSeuwAWeedZcN
// SIG // t0VlNbsn4AnxBYQX4sj0dlko7JD5fWqeqq3/HzUNbBmL
// SIG // p9qeCXV8XlACn9YVWv900F47z04kVwpyTwIDAQABo4IB
// SIG // czCCAW8wHwYDVR0lBBgwFgYKKwYBBAGCN0wIAQYIKwYB
// SIG // BQUHAwMwHQYDVR0OBBYEFLgmchogri2BNGlO4+UxamNO
// SIG // ZJKNMEUGA1UdEQQ+MDykOjA4MR4wHAYDVQQLExVNaWNy
// SIG // b3NvZnQgQ29ycG9yYXRpb24xFjAUBgNVBAUTDTIzMDAx
// SIG // Mis1MDUzNTkwHwYDVR0jBBgwFoAUSG5k5VAF04KqFzc3
// SIG // IrVtqMp1ApUwVAYDVR0fBE0wSzBJoEegRYZDaHR0cDov
// SIG // L3d3dy5taWNyb3NvZnQuY29tL3BraW9wcy9jcmwvTWlj
// SIG // Q29kU2lnUENBMjAxMV8yMDExLTA3LTA4LmNybDBhBggr
// SIG // BgEFBQcBAQRVMFMwUQYIKwYBBQUHMAKGRWh0dHA6Ly93
// SIG // d3cubWljcm9zb2Z0LmNvbS9wa2lvcHMvY2VydHMvTWlj
// SIG // Q29kU2lnUENBMjAxMV8yMDExLTA3LTA4LmNydDAMBgNV
// SIG // HRMBAf8EAjAAMA0GCSqGSIb3DQEBCwUAA4ICAQAo5qgK
// SIG // dgouLEx2XIvqpLRACrBZORzVRislkdqxRl7He3IIGdOB
// SIG // +VOEldHwC+nzhPXS77eCOxwRy4aRnROVIy8uDcS0xtmw
// SIG // wJHgFZsZndrillRisptWmqw8V379xgjeJkV/j5+HPqct
// SIG // 0v+ipLeXkgwCCLK8ysNyodkltYQsF1/5Nb+G/jR9RY5f
// SIG // ov8TybKVwhbmQeGguRS0+X4G0Sqp7FngHZ/A7K2EIU90
// SIG // Fy7ejb9/3TM7+xvwnaW3XKLpfBWJfrd3ZlzPkiApQt5d
// SIG // mntMDpTa0ONskBMnLj1OTqKi0/OY7Ge/uAmknHxSDZTu
// SIG // 5e2O6/8Wrqh20j0Na96CAvnu9ebNhtwpWWt8vfWmMdpZ
// SIG // 12HtbK3KyMfDQF01YosqV1Z/WRphJHzXHw4qhkMJJpec
// SIG // /Z5t6VogWevWnWgQWwBRI8iRuMtGu+m3pf+LAwlb2mcy
// SIG // zN0xW8VTvQUK42UbWyWW5At1wK6S6mUn8ed0rmHXXcT1
// SIG // /Kb3KhbhLvMHFHg9ObfcTWyeE7XQBAiZRItL7wcZZjOb
// SIG // cxV8tqmXqjzFx0kGKj4GfY70nGejcM5xQ9Pt95G88oTk
// SIG // s/1rhmwLuHB2RvICp5UFU+LgNg4nsfQzLNlh4qJDZJ2J
// SIG // S6FHll1tUKyS6ajvNky8ik2wTP6GRwHSHNJM6Ek66PW9
// SIG // /r459vNPQ9PkjjglWTCCB3owggVioAMCAQICCmEOkNIA
// SIG // AAAAAAMwDQYJKoZIhvcNAQELBQAwgYgxCzAJBgNVBAYT
// SIG // AlVTMRMwEQYDVQQIEwpXYXNoaW5ndG9uMRAwDgYDVQQH
// SIG // EwdSZWRtb25kMR4wHAYDVQQKExVNaWNyb3NvZnQgQ29y
// SIG // cG9yYXRpb24xMjAwBgNVBAMTKU1pY3Jvc29mdCBSb290
// SIG // IENlcnRpZmljYXRlIEF1dGhvcml0eSAyMDExMB4XDTEx
// SIG // MDcwODIwNTkwOVoXDTI2MDcwODIxMDkwOVowfjELMAkG
// SIG // A1UEBhMCVVMxEzARBgNVBAgTCldhc2hpbmd0b24xEDAO
// SIG // BgNVBAcTB1JlZG1vbmQxHjAcBgNVBAoTFU1pY3Jvc29m
// SIG // dCBDb3Jwb3JhdGlvbjEoMCYGA1UEAxMfTWljcm9zb2Z0
// SIG // IENvZGUgU2lnbmluZyBQQ0EgMjAxMTCCAiIwDQYJKoZI
// SIG // hvcNAQEBBQADggIPADCCAgoCggIBAKvw+nIQHC6t2G6q
// SIG // ghBNNLrytlghn0IbKmvpWlCquAY4GgRJun/DDB7dN2vG
// SIG // EtgL8DjCmQawyDnVARQxQtOJDXlkh36UYCRsr55JnOlo
// SIG // XtLfm1OyCizDr9mpK656Ca/XllnKYBoF6WZ26DJSJhIv
// SIG // 56sIUM+zRLdd2MQuA3WraPPLbfM6XKEW9Ea64DhkrG5k
// SIG // NXimoGMPLdNAk/jj3gcN1Vx5pUkp5w2+oBN3vpQ97/vj
// SIG // K1oQH01WKKJ6cuASOrdJXtjt7UORg9l7snuGG9k+sYxd
// SIG // 6IlPhBryoS9Z5JA7La4zWMW3Pv4y07MDPbGyr5I4ftKd
// SIG // gCz1TlaRITUlwzluZH9TupwPrRkjhMv0ugOGjfdf8NBS
// SIG // v4yUh7zAIXQlXxgotswnKDglmDlKNs98sZKuHCOnqWbs
// SIG // YR9q4ShJnV+I4iVd0yFLPlLEtVc/JAPw0XpbL9Uj43Bd
// SIG // D1FGd7P4AOG8rAKCX9vAFbO9G9RVS+c5oQ/pI0m8GLhE
// SIG // fEXkwcNyeuBy5yTfv0aZxe/CHFfbg43sTUkwp6uO3+xb
// SIG // n6/83bBm4sGXgXvt1u1L50kppxMopqd9Z4DmimJ4X7Iv
// SIG // hNdXnFy/dygo8e1twyiPLI9AN0/B4YVEicQJTMXUpUMv
// SIG // dJX3bvh4IFgsE11glZo+TzOE2rCIF96eTvSWsLxGoGyY
// SIG // 0uDWiIwLAgMBAAGjggHtMIIB6TAQBgkrBgEEAYI3FQEE
// SIG // AwIBADAdBgNVHQ4EFgQUSG5k5VAF04KqFzc3IrVtqMp1
// SIG // ApUwGQYJKwYBBAGCNxQCBAweCgBTAHUAYgBDAEEwCwYD
// SIG // VR0PBAQDAgGGMA8GA1UdEwEB/wQFMAMBAf8wHwYDVR0j
// SIG // BBgwFoAUci06AjGQQ7kUBU7h6qfHMdEjiTQwWgYDVR0f
// SIG // BFMwUTBPoE2gS4ZJaHR0cDovL2NybC5taWNyb3NvZnQu
// SIG // Y29tL3BraS9jcmwvcHJvZHVjdHMvTWljUm9vQ2VyQXV0
// SIG // MjAxMV8yMDExXzAzXzIyLmNybDBeBggrBgEFBQcBAQRS
// SIG // MFAwTgYIKwYBBQUHMAKGQmh0dHA6Ly93d3cubWljcm9z
// SIG // b2Z0LmNvbS9wa2kvY2VydHMvTWljUm9vQ2VyQXV0MjAx
// SIG // MV8yMDExXzAzXzIyLmNydDCBnwYDVR0gBIGXMIGUMIGR
// SIG // BgkrBgEEAYI3LgMwgYMwPwYIKwYBBQUHAgEWM2h0dHA6
// SIG // Ly93d3cubWljcm9zb2Z0LmNvbS9wa2lvcHMvZG9jcy9w
// SIG // cmltYXJ5Y3BzLmh0bTBABggrBgEFBQcCAjA0HjIgHQBM
// SIG // AGUAZwBhAGwAXwBwAG8AbABpAGMAeQBfAHMAdABhAHQA
// SIG // ZQBtAGUAbgB0AC4gHTANBgkqhkiG9w0BAQsFAAOCAgEA
// SIG // Z/KGpZjgVHkaLtPYdGcimwuWEeFjkplCln3SeQyQwWVf
// SIG // Liw++MNy0W2D/r4/6ArKO79HqaPzadtjvyI1pZddZYSQ
// SIG // fYtGUFXYDJJ80hpLHPM8QotS0LD9a+M+By4pm+Y9G6XU
// SIG // tR13lDni6WTJRD14eiPzE32mkHSDjfTLJgJGKsKKELuk
// SIG // qQUMm+1o+mgulaAqPyprWEljHwlpblqYluSD9MCP80Yr
// SIG // 3vw70L01724lruWvJ+3Q3fMOr5kol5hNDj0L8giJ1h/D
// SIG // Mhji8MUtzluetEk5CsYKwsatruWy2dsViFFFWDgycSca
// SIG // f7H0J/jeLDogaZiyWYlobm+nt3TDQAUGpgEqKD6CPxNN
// SIG // ZgvAs0314Y9/HG8VfUWnduVAKmWjw11SYobDHWM2l4bf
// SIG // 2vP48hahmifhzaWX0O5dY0HjWwechz4GdwbRBrF1HxS+
// SIG // YWG18NzGGwS+30HHDiju3mUv7Jf2oVyW2ADWoUa9WfOX
// SIG // pQlLSBCZgB/QACnFsZulP0V3HjXG0qKin3p6IvpIlR+r
// SIG // +0cjgPWe+L9rt0uX4ut1eBrs6jeZeRhL/9azI2h15q/6
// SIG // /IvrC4DqaTuv/DDtBEyO3991bWORPdGdVk5Pv4BXIqF4
// SIG // ETIheu9BCrE/+6jMpF3BoYibV3FWTkhFwELJm3ZbCoBI
// SIG // a/15n8G9bW1qyVJzEw16UM0xghoNMIIaCQIBATCBlTB+
// SIG // MQswCQYDVQQGEwJVUzETMBEGA1UECBMKV2FzaGluZ3Rv
// SIG // bjEQMA4GA1UEBxMHUmVkbW9uZDEeMBwGA1UEChMVTWlj
// SIG // cm9zb2Z0IENvcnBvcmF0aW9uMSgwJgYDVQQDEx9NaWNy
// SIG // b3NvZnQgQ29kZSBTaWduaW5nIFBDQSAyMDExAhMzAAAE
// SIG // hV6Z7A5ZL83XAAAAAASFMA0GCWCGSAFlAwQCAQUAoIGu
// SIG // MBkGCSqGSIb3DQEJAzEMBgorBgEEAYI3AgEEMBwGCisG
// SIG // AQQBgjcCAQsxDjAMBgorBgEEAYI3AgEVMC8GCSqGSIb3
// SIG // DQEJBDEiBCCXZpt3CnCd4RXL2HgRRXjVpyAwjkOIlZFp
// SIG // RRO2ZCeVeDBCBgorBgEEAYI3AgEMMTQwMqAUgBIATQBp
// SIG // AGMAcgBvAHMAbwBmAHShGoAYaHR0cDovL3d3dy5taWNy
// SIG // b3NvZnQuY29tMA0GCSqGSIb3DQEBAQUABIIBACudfwtN
// SIG // 9VuAmM9dLIqnZEbpeIagHciKuSGdQ+hPZW1VEfq75148
// SIG // waYXFwhuD79IwkkpSnLYV+IlsLOyEOiNhTJGAWHnYLis
// SIG // J9zCttuo80onDTwdISVDtoLdn4vZUaDjyooqf/HNSOQH
// SIG // CznbphbalpmGJEWTb75YivPbFFsRrcUiZ237/bS0TOps
// SIG // 5m79dzr4vjJBm2TGR/uWA6WdzpExpIIjSk7SGEfpaCl/
// SIG // F5DKHRYaFcg5fIzNgS+HLT2vdRVQ0T8XmCifdmj6KQLt
// SIG // Pn5YJldUSkZsPoRwD8p00EGG2vKEA7BrWKPMvvPALC5L
// SIG // r53FmrAUThEYo7g0GyL+LgPpEGehgheXMIIXkwYKKwYB
// SIG // BAGCNwMDATGCF4Mwghd/BgkqhkiG9w0BBwKgghdwMIIX
// SIG // bAIBAzEPMA0GCWCGSAFlAwQCAQUAMIIBUgYLKoZIhvcN
// SIG // AQkQAQSgggFBBIIBPTCCATkCAQEGCisGAQQBhFkKAwEw
// SIG // MTANBglghkgBZQMEAgEFAAQgVER4hbIVelN/e4+2wtEz
// SIG // v5bzhHm3aCaY69VZqxGmffECBmkWQTsMgxgTMjAyNTEx
// SIG // MjIwNzI1NDAuMzUzWjAEgAIB9KCB0aSBzjCByzELMAkG
// SIG // A1UEBhMCVVMxEzARBgNVBAgTCldhc2hpbmd0b24xEDAO
// SIG // BgNVBAcTB1JlZG1vbmQxHjAcBgNVBAoTFU1pY3Jvc29m
// SIG // dCBDb3Jwb3JhdGlvbjElMCMGA1UECxMcTWljcm9zb2Z0
// SIG // IEFtZXJpY2EgT3BlcmF0aW9uczEnMCUGA1UECxMeblNo
// SIG // aWVsZCBUU1MgRVNOOjg5MDAtMDVFMC1EOTQ3MSUwIwYD
// SIG // VQQDExxNaWNyb3NvZnQgVGltZS1TdGFtcCBTZXJ2aWNl
// SIG // oIIR7TCCByAwggUIoAMCAQICEzMAAAIOLMsofZUgdWMA
// SIG // AQAAAg4wDQYJKoZIhvcNAQELBQAwfDELMAkGA1UEBhMC
// SIG // VVMxEzARBgNVBAgTCldhc2hpbmd0b24xEDAOBgNVBAcT
// SIG // B1JlZG1vbmQxHjAcBgNVBAoTFU1pY3Jvc29mdCBDb3Jw
// SIG // b3JhdGlvbjEmMCQGA1UEAxMdTWljcm9zb2Z0IFRpbWUt
// SIG // U3RhbXAgUENBIDIwMTAwHhcNMjUwMTMwMTk0MzAzWhcN
// SIG // MjYwNDIyMTk0MzAzWjCByzELMAkGA1UEBhMCVVMxEzAR
// SIG // BgNVBAgTCldhc2hpbmd0b24xEDAOBgNVBAcTB1JlZG1v
// SIG // bmQxHjAcBgNVBAoTFU1pY3Jvc29mdCBDb3Jwb3JhdGlv
// SIG // bjElMCMGA1UECxMcTWljcm9zb2Z0IEFtZXJpY2EgT3Bl
// SIG // cmF0aW9uczEnMCUGA1UECxMeblNoaWVsZCBUU1MgRVNO
// SIG // Ojg5MDAtMDVFMC1EOTQ3MSUwIwYDVQQDExxNaWNyb3Nv
// SIG // ZnQgVGltZS1TdGFtcCBTZXJ2aWNlMIICIjANBgkqhkiG
// SIG // 9w0BAQEFAAOCAg8AMIICCgKCAgEArObe4kbV7dIW3qPT
// SIG // BO/GWIyKN7GkLljARUO1+LPb6KGEQAUzn9qaEx2rcfhM
// SIG // JwVBgdVdrfxOjMLEDZmOV6TP++Wgq2XcQJ61faOE7ubA
// SIG // XqW233obKzlkQSBqCROj7VqHdQqxXoZtXYs942Nx/Iha
// SIG // 4e56nn54mdUp23FjzMjSMbhhc6UIgwPhOWEt95njKml8
// SIG // IXW9NQpbspof9xCr5J4+HSKUGRFjjzN48W0VQGDeSdrT
// SIG // q2JCXHQ8dJdNlfzWHdapL1AYD8ayr4quZM+xOgGzonwg
// SIG // 0jAYHJ/1+0UMOt9EJM6oadJA1Nqnov2qPSB5rrkXlxI5
// SIG // 46YE7K+AG99yAgCjGMTkHvp+cKhFXBPTk8oZlmSUuQJ1
// SIG // lE54qJOJoMDjQVkNQyzhhZGcF099+CDwqneP9/y3fyLY
// SIG // s4rLclGWLJpfwuGYXQC2732MM799TsX/DU5leSBsVnR5
// SIG // 5Nh4YeG580yqLBGg6yb0DIkPpaKIzO3+W4HcgQZ2EAZu
// SIG // fv4ibMcPJNtu8xdo2zSPjsLPBy3mRrfLeridnlYzQ9Qd
// SIG // GLYLAT9HLAZZ5yPuPnby2EbdHAKsOj4mEs+RUmXG6YtM
// SIG // XQB/43d3c8hgK28i7qOvR7oHxhBG/7DNO63KD9aN3GfH
// SIG // ljG+PjCAfHrjm+Q1Tw5xHBYuDQ7pGDPdYNQ7f6iHpPq7
// SIG // RPPFUvECAwEAAaOCAUkwggFFMB0GA1UdDgQWBBSFcURp
// SIG // UhGRPtREiulBiO2DXBCI2zAfBgNVHSMEGDAWgBSfpxVd
// SIG // AF5iXYP05dJlpxtTNRnpcjBfBgNVHR8EWDBWMFSgUqBQ
// SIG // hk5odHRwOi8vd3d3Lm1pY3Jvc29mdC5jb20vcGtpb3Bz
// SIG // L2NybC9NaWNyb3NvZnQlMjBUaW1lLVN0YW1wJTIwUENB
// SIG // JTIwMjAxMCgxKS5jcmwwbAYIKwYBBQUHAQEEYDBeMFwG
// SIG // CCsGAQUFBzAChlBodHRwOi8vd3d3Lm1pY3Jvc29mdC5j
// SIG // b20vcGtpb3BzL2NlcnRzL01pY3Jvc29mdCUyMFRpbWUt
// SIG // U3RhbXAlMjBQQ0ElMjAyMDEwKDEpLmNydDAMBgNVHRMB
// SIG // Af8EAjAAMBYGA1UdJQEB/wQMMAoGCCsGAQUFBwMIMA4G
// SIG // A1UdDwEB/wQEAwIHgDANBgkqhkiG9w0BAQsFAAOCAgEA
// SIG // deC9ky/i/Dly8Zxkmpdod9JmexbARaKImJFFTmNORfaZ
// SIG // 8D01bnxAxlhKTTctjn2lB1iDqEP/f648DtIUtkqQdAcz
// SIG // AJNoMs/djRljqVm6QXTL660Q6YlmYv7i0uGRnUZ9z9g3
// SIG // HGJpZDT/r2kQF757/pqduyoCO/ZifYRsgkG77TCI5G2K
// SIG // C6iu7Be1moZ/ay419cuUCS+JbxMt0JgPSkQY+enBL/5Q
// SIG // L8w6u3koqkav6QsqsnPLs5kPEnilslrug41APb4vOELJ
// SIG // i46jxgpx+HD8oPrfeUaVvu97J4XsNYglfsF7tkcTJ1oO
// SIG // xLA+Xi5CRy7M1CD3flwpQ/hU71dNxn6ww35PuOX5R/3i
// SIG // kWXNzFGbZ4SyYz8L9yqCg0nFuIlekmwkcnGD5KqFgax3
// SIG // +0rwwOxqx9lDrc9VmtZNu7HWYKRuv3PQqiiPAl+b4Gmv
// SIG // gO6GB2+GQY+0vLvLIMcFiux4Fg0Qcjh9woibuCyfId04
// SIG // kZEQK5h0adJWzX9YgCri/POiChPddr9MquebfIzMYwVO
// SIG // 7qC7K2FSKCpM4frAJIJKRjqGS9ePnZcVTPdQWr82uJDg
// SIG // 01JcM2/kqV7EqlcfJ7geqoVMu6aqYMMNauEjYQMRZxcb
// SIG // MYk5WqC++RjcT0etOZSdll3obRIu//mHyarx/r56nKag
// SIG // o8kPYTWlc7jhB1+DMrqnI8IwggdxMIIFWaADAgECAhMz
// SIG // AAAAFcXna54Cm0mZAAAAAAAVMA0GCSqGSIb3DQEBCwUA
// SIG // MIGIMQswCQYDVQQGEwJVUzETMBEGA1UECBMKV2FzaGlu
// SIG // Z3RvbjEQMA4GA1UEBxMHUmVkbW9uZDEeMBwGA1UEChMV
// SIG // TWljcm9zb2Z0IENvcnBvcmF0aW9uMTIwMAYDVQQDEylN
// SIG // aWNyb3NvZnQgUm9vdCBDZXJ0aWZpY2F0ZSBBdXRob3Jp
// SIG // dHkgMjAxMDAeFw0yMTA5MzAxODIyMjVaFw0zMDA5MzAx
// SIG // ODMyMjVaMHwxCzAJBgNVBAYTAlVTMRMwEQYDVQQIEwpX
// SIG // YXNoaW5ndG9uMRAwDgYDVQQHEwdSZWRtb25kMR4wHAYD
// SIG // VQQKExVNaWNyb3NvZnQgQ29ycG9yYXRpb24xJjAkBgNV
// SIG // BAMTHU1pY3Jvc29mdCBUaW1lLVN0YW1wIFBDQSAyMDEw
// SIG // MIICIjANBgkqhkiG9w0BAQEFAAOCAg8AMIICCgKCAgEA
// SIG // 5OGmTOe0ciELeaLL1yR5vQ7VgtP97pwHB9KpbE51yMo1
// SIG // V/YBf2xK4OK9uT4XYDP/XE/HZveVU3Fa4n5KWv64NmeF
// SIG // RiMMtY0Tz3cywBAY6GB9alKDRLemjkZrBxTzxXb1hlDc
// SIG // wUTIcVxRMTegCjhuje3XD9gmU3w5YQJ6xKr9cmmvHaus
// SIG // 9ja+NSZk2pg7uhp7M62AW36MEBydUv626GIl3GoPz130
// SIG // /o5Tz9bshVZN7928jaTjkY+yOSxRnOlwaQ3KNi1wjjHI
// SIG // NSi947SHJMPgyY9+tVSP3PoFVZhtaDuaRr3tpK56KTes
// SIG // y+uDRedGbsoy1cCGMFxPLOJiss254o2I5JasAUq7vnGp
// SIG // F1tnYN74kpEeHT39IM9zfUGaRnXNxF803RKJ1v2lIH1+
// SIG // /NmeRd+2ci/bfV+AutuqfjbsNkz2K26oElHovwUDo9Fz
// SIG // pk03dJQcNIIP8BDyt0cY7afomXw/TNuvXsLz1dhzPUNO
// SIG // wTM5TI4CvEJoLhDqhFFG4tG9ahhaYQFzymeiXtcodgLi
// SIG // Mxhy16cg8ML6EgrXY28MyTZki1ugpoMhXV8wdJGUlNi5
// SIG // UPkLiWHzNgY1GIRH29wb0f2y1BzFa/ZcUlFdEtsluq9Q
// SIG // BXpsxREdcu+N+VLEhReTwDwV2xo3xwgVGD94q0W29R6H
// SIG // XtqPnhZyacaue7e3PmriLq0CAwEAAaOCAd0wggHZMBIG
// SIG // CSsGAQQBgjcVAQQFAgMBAAEwIwYJKwYBBAGCNxUCBBYE
// SIG // FCqnUv5kxJq+gpE8RjUpzxD/LwTuMB0GA1UdDgQWBBSf
// SIG // pxVdAF5iXYP05dJlpxtTNRnpcjBcBgNVHSAEVTBTMFEG
// SIG // DCsGAQQBgjdMg30BATBBMD8GCCsGAQUFBwIBFjNodHRw
// SIG // Oi8vd3d3Lm1pY3Jvc29mdC5jb20vcGtpb3BzL0RvY3Mv
// SIG // UmVwb3NpdG9yeS5odG0wEwYDVR0lBAwwCgYIKwYBBQUH
// SIG // AwgwGQYJKwYBBAGCNxQCBAweCgBTAHUAYgBDAEEwCwYD
// SIG // VR0PBAQDAgGGMA8GA1UdEwEB/wQFMAMBAf8wHwYDVR0j
// SIG // BBgwFoAU1fZWy4/oolxiaNE9lJBb186aGMQwVgYDVR0f
// SIG // BE8wTTBLoEmgR4ZFaHR0cDovL2NybC5taWNyb3NvZnQu
// SIG // Y29tL3BraS9jcmwvcHJvZHVjdHMvTWljUm9vQ2VyQXV0
// SIG // XzIwMTAtMDYtMjMuY3JsMFoGCCsGAQUFBwEBBE4wTDBK
// SIG // BggrBgEFBQcwAoY+aHR0cDovL3d3dy5taWNyb3NvZnQu
// SIG // Y29tL3BraS9jZXJ0cy9NaWNSb29DZXJBdXRfMjAxMC0w
// SIG // Ni0yMy5jcnQwDQYJKoZIhvcNAQELBQADggIBAJ1Vffwq
// SIG // reEsH2cBMSRb4Z5yS/ypb+pcFLY+TkdkeLEGk5c9MTO1
// SIG // OdfCcTY/2mRsfNB1OW27DzHkwo/7bNGhlBgi7ulmZzpT
// SIG // Td2YurYeeNg2LpypglYAA7AFvonoaeC6Ce5732pvvinL
// SIG // btg/SHUB2RjebYIM9W0jVOR4U3UkV7ndn/OOPcbzaN9l
// SIG // 9qRWqveVtihVJ9AkvUCgvxm2EhIRXT0n4ECWOKz3+SmJ
// SIG // w7wXsFSFQrP8DJ6LGYnn8AtqgcKBGUIZUnWKNsIdw2Fz
// SIG // Lixre24/LAl4FOmRsqlb30mjdAy87JGA0j3mSj5mO0+7
// SIG // hvoyGtmW9I/2kQH2zsZ0/fZMcm8Qq3UwxTSwethQ/gpY
// SIG // 3UA8x1RtnWN0SCyxTkctwRQEcb9k+SS+c23Kjgm9swFX
// SIG // SVRk2XPXfx5bRAGOWhmRaw2fpCjcZxkoJLo4S5pu+yFU
// SIG // a2pFEUep8beuyOiJXk+d0tBMdrVXVAmxaQFEfnyhYWxz
// SIG // /gq77EFmPWn9y8FBSX5+k77L+DvktxW/tM4+pTFRhLy/
// SIG // AsGConsXHRWJjXD+57XQKBqJC4822rpM+Zv/Cuk0+CQ1
// SIG // ZyvgDbjmjJnW4SLq8CdCPSWU5nR0W2rRnj7tfqAxM328
// SIG // y+l7vzhwRNGQ8cirOoo6CGJ/2XBjU02N7oJtpQUQwXEG
// SIG // ahC0HVUzWLOhcGbyoYIDUDCCAjgCAQEwgfmhgdGkgc4w
// SIG // gcsxCzAJBgNVBAYTAlVTMRMwEQYDVQQIEwpXYXNoaW5n
// SIG // dG9uMRAwDgYDVQQHEwdSZWRtb25kMR4wHAYDVQQKExVN
// SIG // aWNyb3NvZnQgQ29ycG9yYXRpb24xJTAjBgNVBAsTHE1p
// SIG // Y3Jvc29mdCBBbWVyaWNhIE9wZXJhdGlvbnMxJzAlBgNV
// SIG // BAsTHm5TaGllbGQgVFNTIEVTTjo4OTAwLTA1RTAtRDk0
// SIG // NzElMCMGA1UEAxMcTWljcm9zb2Z0IFRpbWUtU3RhbXAg
// SIG // U2VydmljZaIjCgEBMAcGBSsOAwIaAxUASuh2P2Vi5znD
// SIG // BELI5AwKAfyWVgiggYMwgYCkfjB8MQswCQYDVQQGEwJV
// SIG // UzETMBEGA1UECBMKV2FzaGluZ3RvbjEQMA4GA1UEBxMH
// SIG // UmVkbW9uZDEeMBwGA1UEChMVTWljcm9zb2Z0IENvcnBv
// SIG // cmF0aW9uMSYwJAYDVQQDEx1NaWNyb3NvZnQgVGltZS1T
// SIG // dGFtcCBQQ0EgMjAxMDANBgkqhkiG9w0BAQsFAAIFAOzL
// SIG // SocwIhgPMjAyNTExMjEyMDMxMDNaGA8yMDI1MTEyMjIw
// SIG // MzEwM1owdzA9BgorBgEEAYRZCgQBMS8wLTAKAgUA7MtK
// SIG // hwIBADAKAgEAAgIHNQIB/zAHAgEAAgISZTAKAgUA7Myc
// SIG // BwIBADA2BgorBgEEAYRZCgQCMSgwJjAMBgorBgEEAYRZ
// SIG // CgMCoAowCAIBAAIDB6EgoQowCAIBAAIDAYagMA0GCSqG
// SIG // SIb3DQEBCwUAA4IBAQAwGdqlcqhc7HK/ycSh9YV8iZSI
// SIG // CmnUB46WXzfKBsHQjWcLw8HxexiSy8XjC8niDqpIiEKS
// SIG // +PeSIrZ31H9q5Ztzr23ULVAi92/89BBzHal2j2XVO3pF
// SIG // Sr/TluQ6ck2JX+cYBlbAA4R3dUp0WZStjLEAz3hOXMHx
// SIG // 9dKkZ+j1OB8uqdbtcHSID8+JjkY5zSrRnfnHQDKwfSwD
// SIG // KqADY154dBOj8vqIxDhklHddMBQ6mclgPvF4JZOcmokG
// SIG // w5qR6tas8V9IyxY62w0Alrepns7NdsvIvY7UA26UzGtu
// SIG // fk/1dTWb8qfWMX/h+ViAaMKe71F2ouaPe2XddexE8ByT
// SIG // rPV+beXFMYIEDTCCBAkCAQEwgZMwfDELMAkGA1UEBhMC
// SIG // VVMxEzARBgNVBAgTCldhc2hpbmd0b24xEDAOBgNVBAcT
// SIG // B1JlZG1vbmQxHjAcBgNVBAoTFU1pY3Jvc29mdCBDb3Jw
// SIG // b3JhdGlvbjEmMCQGA1UEAxMdTWljcm9zb2Z0IFRpbWUt
// SIG // U3RhbXAgUENBIDIwMTACEzMAAAIOLMsofZUgdWMAAQAA
// SIG // Ag4wDQYJYIZIAWUDBAIBBQCgggFKMBoGCSqGSIb3DQEJ
// SIG // AzENBgsqhkiG9w0BCRABBDAvBgkqhkiG9w0BCQQxIgQg
// SIG // cjbMis4hNqiGCFQ0eGiD/y2ixv1F0AyVLSmBkiHZIKQw
// SIG // gfoGCyqGSIb3DQEJEAIvMYHqMIHnMIHkMIG9BCABdB1z
// SIG // JfDpgZCtuu5saGykoocDnT9HlDV0DMqT808ShjCBmDCB
// SIG // gKR+MHwxCzAJBgNVBAYTAlVTMRMwEQYDVQQIEwpXYXNo
// SIG // aW5ndG9uMRAwDgYDVQQHEwdSZWRtb25kMR4wHAYDVQQK
// SIG // ExVNaWNyb3NvZnQgQ29ycG9yYXRpb24xJjAkBgNVBAMT
// SIG // HU1pY3Jvc29mdCBUaW1lLVN0YW1wIFBDQSAyMDEwAhMz
// SIG // AAACDizLKH2VIHVjAAEAAAIOMCIEIM2xZW/UZr2FVBJi
// SIG // 1w/QrulS4enh/mA7qbs9vP5Q5jFgMA0GCSqGSIb3DQEB
// SIG // CwUABIICAHdPE/XqYJgZKiE037ousPusrpq1Yyuq+iwM
// SIG // e8ILN78aRNOZwyzor5M6GP1IxKUO+OQi81GCbySXbJcO
// SIG // GkUeYFV0eI5VZcFchg1u2623uXVIuwzqvWJp+zOl+TL+
// SIG // 2qT38wO3fjZHc5uRK/PYpXTSP9rAhN1cXg2yy5ItruRO
// SIG // 1SzLHCBgsdbeXto1JI4HbMREQcVJQ0P1kuha2sMAmpbM
// SIG // VRcRbU6m3SnwEwwCYeA7+x03GaDgito0xIUCDmEMK/w0
// SIG // afY2H3cZuPP0ZeBul0bdtpDCRtuFyBSKXvzTk9umzmO+
// SIG // dIbsj8yRmLbQ//es3xBCqtGeQ7h/pkrUMiyBsOrKQbVt
// SIG // jxYgMRItDRggQpU5NJ1yScJpBy3xwCefQ3Gt0Q6EjKgU
// SIG // BLRz5uJZArupov1FtW4KIpFF7VibfW2kHh4JcnxTE7f2
// SIG // pljS1rFO2w1mmzVsDtJmmMu/qksGHABI91fDsUYtTK1N
// SIG // 9RZLl/nuRjj32YjgygiOgAxN3V4P4/Dayg4qwN9ngfMR
// SIG // QTuxMxYXqJl2O5qkIb/kF00U6pEc9Ne0JKEnkpkK/9u/
// SIG // 3RixQK+BsWSw+ZreWVo4UH/nSb94d/9STRhUdATyxnFu
// SIG // whWQG/h8ZWnxCFqVInEFNZDpD4/7TUy2+ZFCSeigb1kp
// SIG // wxMV6qJgITfO7dBami1zEZVsUHUzax/D
// SIG // End signature block
