const plugin = require("plugin-vs-v2");

let SaveAPI = null;

var menuItems = new Array();
var htmlContextMenu;
var copyLabel;
var saveLabel;
var printLabel;

const hasSelectedText = () => {
    return window.getSelection().toString().length > 0;
};

const copyCommand = () => {
    const selectedText = window.getSelection().toString();

    navigator.clipboard.writeText(selectedText).then(() => {
    }).catch(err => {
        console.error("Failed to copy text: ", err);
    });
};

const saveCommand = () => {
    SaveAPI ??= plugin.JSONMarshaler.attachToMarshaledObject("SaveObject", {
        save: function (html) {
            return this._call("SaveHtmlContent", html);
        }

    }, true);

    var htmlContent = document.querySelector("html").innerHTML;
    SaveAPI.save(htmlContent);
};

const printCommand = () => {
    window.print();
};

// Uncomment access key and event listener when the Daytona Key down event can handle 2 keys being pressed
// Will verify that pressing the keys trigger the commands
// Bug 2175234 needs to be resolved first

/* document.addEventListener("keydown", (event) => {
    if (event.ctrlKey && event.key == "p") {
        printCommand();
    }

    if (event.ctrlKey && event.key == "s") {
        saveCommand();
    }

    if (event.ctrlKey && event.key == "c") {
        copyCommand();
    }
}); */

const createMenuItems = () => {
    return [
        {
            id: "Copy",
            callback: copyCommand,
            label: copyLabel,
            type: plugin.ContextMenu.MenuItemType.command,
            disabled: () => !hasSelectedText(),
            //accessKey: "Ctrl+C",
        },
        {
            id: "Save",
            callback: saveCommand,
            label: saveLabel,
            type: plugin.ContextMenu.MenuItemType.command,
            // accessKey: "Ctrl+S",
        },
        {
            id: "Print",
            callback: printCommand,
            label: printLabel,
            type: plugin.ContextMenu.MenuItemType.command,
            // accessKey: "Ctrl+P",
        }
    ];
};

plugin.Messaging.addEventListener("pluginready", function () {
    copyLabel = plugin.Resources.getString("CopyMenuItem");
    saveLabel = plugin.Resources.getString("SaveAsHTMLMenuItem");
    printLabel = plugin.Resources.getString("PrintHTMLMenuItem");

    menuItems = createMenuItems();

    htmlContextMenu = plugin.ContextMenu.create(menuItems, null, null, null, null);
    htmlContextMenu.attach(document.getElementById("___markdown-content___"));
    return htmlContextMenu;
});
// SIG // Begin signature block
// SIG // MIIoPQYJKoZIhvcNAQcCoIIoLjCCKCoCAQExDzANBglg
// SIG // hkgBZQMEAgEFADB3BgorBgEEAYI3AgEEoGkwZzAyBgor
// SIG // BgEEAYI3AgEeMCQCAQEEEBDgyQbOONQRoqMAEEvTUJAC
// SIG // AQACAQACAQACAQACAQAwMTANBglghkgBZQMEAgEFAAQg
// SIG // EaZ6FCPcHjd/agMGstA2V3yZFJNh0jQ35lBYNbfubCig
// SIG // gg2LMIIGCTCCA/GgAwIBAgITMwAABG1VwNQ7KJwL3gAA
// SIG // AAAEbTANBgkqhkiG9w0BAQsFADB+MQswCQYDVQQGEwJV
// SIG // UzETMBEGA1UECBMKV2FzaGluZ3RvbjEQMA4GA1UEBxMH
// SIG // UmVkbW9uZDEeMBwGA1UEChMVTWljcm9zb2Z0IENvcnBv
// SIG // cmF0aW9uMSgwJgYDVQQDEx9NaWNyb3NvZnQgQ29kZSBT
// SIG // aWduaW5nIFBDQSAyMDExMB4XDTI1MDUxNTE4NDgzMVoX
// SIG // DTI2MDcwNzE4NDgzMVowgYgxCzAJBgNVBAYTAlVTMRMw
// SIG // EQYDVQQIEwpXYXNoaW5ndG9uMRAwDgYDVQQHEwdSZWRt
// SIG // b25kMR4wHAYDVQQKExVNaWNyb3NvZnQgQ29ycG9yYXRp
// SIG // b24xMjAwBgNVBAMTKU1pY3Jvc29mdCAzcmQgUGFydHkg
// SIG // QXBwbGljYXRpb24gQ29tcG9uZW50MIIBIjANBgkqhkiG
// SIG // 9w0BAQEFAAOCAQ8AMIIBCgKCAQEAyBHt+VeSbIY6662r
// SIG // kUL0P2fUdQAt4d47pwA+bbE70k5yhE793jVQVQOCUNSw
// SIG // i8fsG99gYwcrFIaHcAw3T/GQpMxlCYywdEEdW6IQTAs2
// SIG // Jndcqa8b0goD7ukXaALu/l4DUfVmaczO36obQJeSOIyq
// SIG // GSK9XezeqTgznyphrucEkYVjZs8ZKw6NTQnWa2g+q0no
// SIG // fxmtvNrpiGeIyVs/HusXuNKZDnC+8AxTY46gxA9a4PL/
// SIG // dyLd1G8/Ea9Hlw9E3CdyPWdBN1drmHbypFE7xbnaNfi5
// SIG // 7Sy+C+F1aUGF88GcsH3tbmZBgKmhfLliwSPg5B4SIvoH
// SIG // fhYKCIZAQ3n2DIHUjQIDAQABo4IBczCCAW8wHwYDVR0l
// SIG // BBgwFgYKKwYBBAGCN0wRAQYIKwYBBQUHAwMwHQYDVR0O
// SIG // BBYEFAw/1ezkTppOz5nRj8Hf8XdeyQh3MEUGA1UdEQQ+
// SIG // MDykOjA4MR4wHAYDVQQLExVNaWNyb3NvZnQgQ29ycG9y
// SIG // YXRpb24xFjAUBgNVBAUTDTIzMTUyMis1MDUxMTgwHwYD
// SIG // VR0jBBgwFoAUSG5k5VAF04KqFzc3IrVtqMp1ApUwVAYD
// SIG // VR0fBE0wSzBJoEegRYZDaHR0cDovL3d3dy5taWNyb3Nv
// SIG // ZnQuY29tL3BraW9wcy9jcmwvTWljQ29kU2lnUENBMjAx
// SIG // MV8yMDExLTA3LTA4LmNybDBhBggrBgEFBQcBAQRVMFMw
// SIG // UQYIKwYBBQUHMAKGRWh0dHA6Ly93d3cubWljcm9zb2Z0
// SIG // LmNvbS9wa2lvcHMvY2VydHMvTWljQ29kU2lnUENBMjAx
// SIG // MV8yMDExLTA3LTA4LmNydDAMBgNVHRMBAf8EAjAAMA0G
// SIG // CSqGSIb3DQEBCwUAA4ICAQBt8CaELACDHC6ZNiley0yn
// SIG // Hs0sXgAzeUGuw2Sqi+Juq4HqI2r+uDxAv+ygvl9iNDMU
// SIG // TZGCp91YltpJ37uheteZCZjvwTdJIzf1WG77lENdXtsj
// SIG // 4Np3EPcm1zuGhFfuvcJaTTUjXTx5D1SQYMKZjpEoUrYA
// SIG // DHbRrS/M8shSlXVOT9L/hxDgaaW/k9OV8T9UtyLr502R
// SIG // 1skZwnUnpYumS3vZrmlB4UIANmAwX6oAvUZmUUdfoKoL
// SIG // Xocp1uOGNYa7QjaOU27qvaUH77s024S185E1RhUSW8j2
// SIG // Uu9iIyHA4dR9dqY+SQBLhTiTQd9o5Mwi2ywOpFKuzSSi
// SIG // /wapBypz1vOR4dkRo0lVVfuAs3gf1XbTZMsKNig62nAU
// SIG // /tKDk30DKVxGyc0MLFuykxDutjVFG7WTYq3hHiYk329n
// SIG // 8RTKOxmsHI6eZpVc3MTNlH/clfGBOlmnZpH1jjvki2Ln
// SIG // HEhz7DD5jSBIuZtwWgVOsnJlOQ6Uw4NJOtcGcMPGyFfM
// SIG // zihpqvOz0pb+SbG/+chGe8jDA0VngIFi4MNIbJQGILK/
// SIG // SOo+p+VKXGPmgF1K3k4BHk3LrFb+DefoYd3L9dNxoZYk
// SIG // invogJOYK4MN79xSidOTZpBZC8K4w1lfLHXVOBb6OZql
// SIG // dt2C8jGcPZ+oY+fr91BxDCOE9DAKkJySs9oHVHDEUAQr
// SIG // tzCCB3owggVioAMCAQICCmEOkNIAAAAAAAMwDQYJKoZI
// SIG // hvcNAQELBQAwgYgxCzAJBgNVBAYTAlVTMRMwEQYDVQQI
// SIG // EwpXYXNoaW5ndG9uMRAwDgYDVQQHEwdSZWRtb25kMR4w
// SIG // HAYDVQQKExVNaWNyb3NvZnQgQ29ycG9yYXRpb24xMjAw
// SIG // BgNVBAMTKU1pY3Jvc29mdCBSb290IENlcnRpZmljYXRl
// SIG // IEF1dGhvcml0eSAyMDExMB4XDTExMDcwODIwNTkwOVoX
// SIG // DTI2MDcwODIxMDkwOVowfjELMAkGA1UEBhMCVVMxEzAR
// SIG // BgNVBAgTCldhc2hpbmd0b24xEDAOBgNVBAcTB1JlZG1v
// SIG // bmQxHjAcBgNVBAoTFU1pY3Jvc29mdCBDb3Jwb3JhdGlv
// SIG // bjEoMCYGA1UEAxMfTWljcm9zb2Z0IENvZGUgU2lnbmlu
// SIG // ZyBQQ0EgMjAxMTCCAiIwDQYJKoZIhvcNAQEBBQADggIP
// SIG // ADCCAgoCggIBAKvw+nIQHC6t2G6qghBNNLrytlghn0Ib
// SIG // KmvpWlCquAY4GgRJun/DDB7dN2vGEtgL8DjCmQawyDnV
// SIG // ARQxQtOJDXlkh36UYCRsr55JnOloXtLfm1OyCizDr9mp
// SIG // K656Ca/XllnKYBoF6WZ26DJSJhIv56sIUM+zRLdd2MQu
// SIG // A3WraPPLbfM6XKEW9Ea64DhkrG5kNXimoGMPLdNAk/jj
// SIG // 3gcN1Vx5pUkp5w2+oBN3vpQ97/vjK1oQH01WKKJ6cuAS
// SIG // OrdJXtjt7UORg9l7snuGG9k+sYxd6IlPhBryoS9Z5JA7
// SIG // La4zWMW3Pv4y07MDPbGyr5I4ftKdgCz1TlaRITUlwzlu
// SIG // ZH9TupwPrRkjhMv0ugOGjfdf8NBSv4yUh7zAIXQlXxgo
// SIG // tswnKDglmDlKNs98sZKuHCOnqWbsYR9q4ShJnV+I4iVd
// SIG // 0yFLPlLEtVc/JAPw0XpbL9Uj43BdD1FGd7P4AOG8rAKC
// SIG // X9vAFbO9G9RVS+c5oQ/pI0m8GLhEfEXkwcNyeuBy5yTf
// SIG // v0aZxe/CHFfbg43sTUkwp6uO3+xbn6/83bBm4sGXgXvt
// SIG // 1u1L50kppxMopqd9Z4DmimJ4X7IvhNdXnFy/dygo8e1t
// SIG // wyiPLI9AN0/B4YVEicQJTMXUpUMvdJX3bvh4IFgsE11g
// SIG // lZo+TzOE2rCIF96eTvSWsLxGoGyY0uDWiIwLAgMBAAGj
// SIG // ggHtMIIB6TAQBgkrBgEEAYI3FQEEAwIBADAdBgNVHQ4E
// SIG // FgQUSG5k5VAF04KqFzc3IrVtqMp1ApUwGQYJKwYBBAGC
// SIG // NxQCBAweCgBTAHUAYgBDAEEwCwYDVR0PBAQDAgGGMA8G
// SIG // A1UdEwEB/wQFMAMBAf8wHwYDVR0jBBgwFoAUci06AjGQ
// SIG // Q7kUBU7h6qfHMdEjiTQwWgYDVR0fBFMwUTBPoE2gS4ZJ
// SIG // aHR0cDovL2NybC5taWNyb3NvZnQuY29tL3BraS9jcmwv
// SIG // cHJvZHVjdHMvTWljUm9vQ2VyQXV0MjAxMV8yMDExXzAz
// SIG // XzIyLmNybDBeBggrBgEFBQcBAQRSMFAwTgYIKwYBBQUH
// SIG // MAKGQmh0dHA6Ly93d3cubWljcm9zb2Z0LmNvbS9wa2kv
// SIG // Y2VydHMvTWljUm9vQ2VyQXV0MjAxMV8yMDExXzAzXzIy
// SIG // LmNydDCBnwYDVR0gBIGXMIGUMIGRBgkrBgEEAYI3LgMw
// SIG // gYMwPwYIKwYBBQUHAgEWM2h0dHA6Ly93d3cubWljcm9z
// SIG // b2Z0LmNvbS9wa2lvcHMvZG9jcy9wcmltYXJ5Y3BzLmh0
// SIG // bTBABggrBgEFBQcCAjA0HjIgHQBMAGUAZwBhAGwAXwBw
// SIG // AG8AbABpAGMAeQBfAHMAdABhAHQAZQBtAGUAbgB0AC4g
// SIG // HTANBgkqhkiG9w0BAQsFAAOCAgEAZ/KGpZjgVHkaLtPY
// SIG // dGcimwuWEeFjkplCln3SeQyQwWVfLiw++MNy0W2D/r4/
// SIG // 6ArKO79HqaPzadtjvyI1pZddZYSQfYtGUFXYDJJ80hpL
// SIG // HPM8QotS0LD9a+M+By4pm+Y9G6XUtR13lDni6WTJRD14
// SIG // eiPzE32mkHSDjfTLJgJGKsKKELukqQUMm+1o+mgulaAq
// SIG // PyprWEljHwlpblqYluSD9MCP80Yr3vw70L01724lruWv
// SIG // J+3Q3fMOr5kol5hNDj0L8giJ1h/DMhji8MUtzluetEk5
// SIG // CsYKwsatruWy2dsViFFFWDgycScaf7H0J/jeLDogaZiy
// SIG // WYlobm+nt3TDQAUGpgEqKD6CPxNNZgvAs0314Y9/HG8V
// SIG // fUWnduVAKmWjw11SYobDHWM2l4bf2vP48hahmifhzaWX
// SIG // 0O5dY0HjWwechz4GdwbRBrF1HxS+YWG18NzGGwS+30HH
// SIG // Diju3mUv7Jf2oVyW2ADWoUa9WfOXpQlLSBCZgB/QACnF
// SIG // sZulP0V3HjXG0qKin3p6IvpIlR+r+0cjgPWe+L9rt0uX
// SIG // 4ut1eBrs6jeZeRhL/9azI2h15q/6/IvrC4DqaTuv/DDt
// SIG // BEyO3991bWORPdGdVk5Pv4BXIqF4ETIheu9BCrE/+6jM
// SIG // pF3BoYibV3FWTkhFwELJm3ZbCoBIa/15n8G9bW1qyVJz
// SIG // Ew16UM0xghoKMIIaBgIBATCBlTB+MQswCQYDVQQGEwJV
// SIG // UzETMBEGA1UECBMKV2FzaGluZ3RvbjEQMA4GA1UEBxMH
// SIG // UmVkbW9uZDEeMBwGA1UEChMVTWljcm9zb2Z0IENvcnBv
// SIG // cmF0aW9uMSgwJgYDVQQDEx9NaWNyb3NvZnQgQ29kZSBT
// SIG // aWduaW5nIFBDQSAyMDExAhMzAAAEbVXA1DsonAveAAAA
// SIG // AARtMA0GCWCGSAFlAwQCAQUAoIGuMBkGCSqGSIb3DQEJ
// SIG // AzEMBgorBgEEAYI3AgEEMBwGCisGAQQBgjcCAQsxDjAM
// SIG // BgorBgEEAYI3AgEVMC8GCSqGSIb3DQEJBDEiBCBCYiEe
// SIG // Lc2KWRRNzgPad/r16siN0efBUqiKQYMNcTqQ+DBCBgor
// SIG // BgEEAYI3AgEMMTQwMqAUgBIATQBpAGMAcgBvAHMAbwBm
// SIG // AHShGoAYaHR0cDovL3d3dy5taWNyb3NvZnQuY29tMA0G
// SIG // CSqGSIb3DQEBAQUABIIBAA3mMDUtV51szoKqkE6EK2iK
// SIG // 0AacNnOwqXaAvK0mSuoRdn9rJb/peWg4d0ia8zmk4REs
// SIG // tehzjIO2LrNZ4JtSEBYIZ/xWoTV00Tvb4L4PDkP/qoQM
// SIG // 9KM+/Ui4YaNYPArWHKkc26w3YxnJIZzRU5PEu1+caDw9
// SIG // tUquDQZfXBm+e+xgnpoLzjsnuUAVGkWuA7M8D2AFDbcx
// SIG // uWqVaSnwttU+vGfNQFvvuiiw7IftS99Rts7KpqGtAfQX
// SIG // N1ap0itS9gDDtKuzH3tHjyKynJ9FQhcWaJNj+xepyw6s
// SIG // 3qJHKVUXkgMrxzG8FGJOe5ZzlOltS3Lc0W6uQb4YYmsH
// SIG // PLb3uWSk7Z2hgheUMIIXkAYKKwYBBAGCNwMDATGCF4Aw
// SIG // ghd8BgkqhkiG9w0BBwKgghdtMIIXaQIBAzEPMA0GCWCG
// SIG // SAFlAwQCAQUAMIIBUgYLKoZIhvcNAQkQAQSgggFBBIIB
// SIG // PTCCATkCAQEGCisGAQQBhFkKAwEwMTANBglghkgBZQME
// SIG // AgEFAAQgCMBEwkce8P+QoLhl5UbxtLdtkTIVpWXZFYtK
// SIG // CCI6LfQCBmknPYC4DBgTMjAyNTEyMDgyMzQwMjIuODg4
// SIG // WjAEgAIB9KCB0aSBzjCByzELMAkGA1UEBhMCVVMxEzAR
// SIG // BgNVBAgTCldhc2hpbmd0b24xEDAOBgNVBAcTB1JlZG1v
// SIG // bmQxHjAcBgNVBAoTFU1pY3Jvc29mdCBDb3Jwb3JhdGlv
// SIG // bjElMCMGA1UECxMcTWljcm9zb2Z0IEFtZXJpY2EgT3Bl
// SIG // cmF0aW9uczEnMCUGA1UECxMeblNoaWVsZCBUU1MgRVNO
// SIG // OkYwMDItMDVFMC1EOTQ3MSUwIwYDVQQDExxNaWNyb3Nv
// SIG // ZnQgVGltZS1TdGFtcCBTZXJ2aWNloIIR6jCCByAwggUI
// SIG // oAMCAQICEzMAAAIFPHVsgkSHzf4AAQAAAgUwDQYJKoZI
// SIG // hvcNAQELBQAwfDELMAkGA1UEBhMCVVMxEzARBgNVBAgT
// SIG // Cldhc2hpbmd0b24xEDAOBgNVBAcTB1JlZG1vbmQxHjAc
// SIG // BgNVBAoTFU1pY3Jvc29mdCBDb3Jwb3JhdGlvbjEmMCQG
// SIG // A1UEAxMdTWljcm9zb2Z0IFRpbWUtU3RhbXAgUENBIDIw
// SIG // MTAwHhcNMjUwMTMwMTk0MjQ5WhcNMjYwNDIyMTk0MjQ5
// SIG // WjCByzELMAkGA1UEBhMCVVMxEzARBgNVBAgTCldhc2hp
// SIG // bmd0b24xEDAOBgNVBAcTB1JlZG1vbmQxHjAcBgNVBAoT
// SIG // FU1pY3Jvc29mdCBDb3Jwb3JhdGlvbjElMCMGA1UECxMc
// SIG // TWljcm9zb2Z0IEFtZXJpY2EgT3BlcmF0aW9uczEnMCUG
// SIG // A1UECxMeblNoaWVsZCBUU1MgRVNOOkYwMDItMDVFMC1E
// SIG // OTQ3MSUwIwYDVQQDExxNaWNyb3NvZnQgVGltZS1TdGFt
// SIG // cCBTZXJ2aWNlMIICIjANBgkqhkiG9w0BAQEFAAOCAg8A
// SIG // MIICCgKCAgEAkpLy33e4Bda9sBncvOQhWFx1AvMsBMg+
// SIG // C0S79FmBF3nmdLuWLiu6dnF1c0JmTzh0zfE1qhtkj5VG
// SIG // /uz5XcxQwwJUd71PKYjo5obvax1uNzNnW6K/Y5fYJboc
// SIG // 8FHdknIlRmu3/beu7TNyhSkUjFxbRyhdysAQe2laPm9a
// SIG // suafQ1paNjeRRqwahzBFZTcs63h2KAyy/pvH0rKjLv4m
// SIG // FKscyuReEuyGOTXpgAfAfgN0IMFSIuuCiSH3imVHolig
// SIG // k3+KHVID9wEIpcYePD+s+wE+CANHTBLSoWCxbOFvyjQz
// SIG // LGK+yqUDylQnAuRPLgx3SnsLm8s3p5E8cuH39Td4PMoa
// SIG // OT4vQX40dFcra5JqQ33qfCT8HG+ATTiFzqNaX3R2fBL5
// SIG // 0eyRWRUIqqTGRZTuQgLk2B/Lo3OT1B5WjACfDRGvUxSU
// SIG // zkgawez0YHof+jSdsbvcsT4f5FTfQRrLPdzAulI6aMXj
// SIG // OMe9G8G8IivEjRyDvA/HKpe1Unr1GG4zeDaIBRcIQQpY
// SIG // aHRP83hj6usuosQ+M+uSB2N88BUGwVV/8Pi/1RzZ/wTB
// SIG // rNjxh55UYzvypPDSKTeLIZBUKgNXzNPH66w0jRGPVSg7
// SIG // abFKQBedWNaEOrSYVjNXd53gl4em/+jfl3hzkQsJ2PNy
// SIG // vqRTDIYPIrF0G+ikZeuZIPF2AXeCcJGyqFUCAwEAAaOC
// SIG // AUkwggFFMB0GA1UdDgQWBBR0elq7Nu2+vsid2xGfaOTX
// SIG // S9Wy8DAfBgNVHSMEGDAWgBSfpxVdAF5iXYP05dJlpxtT
// SIG // NRnpcjBfBgNVHR8EWDBWMFSgUqBQhk5odHRwOi8vd3d3
// SIG // Lm1pY3Jvc29mdC5jb20vcGtpb3BzL2NybC9NaWNyb3Nv
// SIG // ZnQlMjBUaW1lLVN0YW1wJTIwUENBJTIwMjAxMCgxKS5j
// SIG // cmwwbAYIKwYBBQUHAQEEYDBeMFwGCCsGAQUFBzAChlBo
// SIG // dHRwOi8vd3d3Lm1pY3Jvc29mdC5jb20vcGtpb3BzL2Nl
// SIG // cnRzL01pY3Jvc29mdCUyMFRpbWUtU3RhbXAlMjBQQ0El
// SIG // MjAyMDEwKDEpLmNydDAMBgNVHRMBAf8EAjAAMBYGA1Ud
// SIG // JQEB/wQMMAoGCCsGAQUFBwMIMA4GA1UdDwEB/wQEAwIH
// SIG // gDANBgkqhkiG9w0BAQsFAAOCAgEADrsZOO29Yu+VfNU8
// SIG // esaNdMTSK+M2cWFX5BeUxatpJ3Tx4M1ci57LMPxypBGU
// SIG // QoGVaZChCemOI7xubboDIvlo7e4VDEoqZPkaQeYBUL4d
// SIG // cZgBC9n5XoM01hLJ49MKxEqZSOWd74H9nhlwK/0XKho0
// SIG // qaLh2w9h2PWNxdDpehUQwlfxxBikR859jOa0KRRko2nE
// SIG // +A5KlWJnpvwKzn0r1aI5yhCFvdeFMRrboSUq/YzqOUak
// SIG // 1+xiKm7bze84VpXfot18XYXTXH5UM/WIaBakHsQXp6CE
// SIG // YADwLcB+vMXM6/SzAt5fQCxKZ7LztEYij1xeJdtvzn3B
// SIG // X32qYZ5f0w8JIiX8TsgDH1Bd8SPft4s09Vl9ghbNkWjg
// SIG // Kt3XKIcicPsURtBPMJAh6pFeewW1ARMy1/C/ZRidQ6MW
// SIG // DaaA1+4kMyfUHZMqYuX7++9xNwofAPraMXhaehYn0Gcg
// SIG // nPCHCAZR8mpOjG0+mE1UDYEP4fBRfkuTqj+whAhbyB9i
// SIG // rdj9BpTrvQtAX2rIZ046HZrWRWbKbVL4q5P9hziy4wYj
// SIG // Iw8CbEABQMybs+GbU8qK67xEddBpf5m5lYh6obzQAn08
// SIG // z4i34w4Mr6fbO/2x7vwmpSpnoiVCxo4f5cAI+d9faYIL
// SIG // Biam4SeBWxXPqFOc3325v6yo1WfJMTQ94ptdEKeNZ9rf
// SIG // 6qcj+hEwggdxMIIFWaADAgECAhMzAAAAFcXna54Cm0mZ
// SIG // AAAAAAAVMA0GCSqGSIb3DQEBCwUAMIGIMQswCQYDVQQG
// SIG // EwJVUzETMBEGA1UECBMKV2FzaGluZ3RvbjEQMA4GA1UE
// SIG // BxMHUmVkbW9uZDEeMBwGA1UEChMVTWljcm9zb2Z0IENv
// SIG // cnBvcmF0aW9uMTIwMAYDVQQDEylNaWNyb3NvZnQgUm9v
// SIG // dCBDZXJ0aWZpY2F0ZSBBdXRob3JpdHkgMjAxMDAeFw0y
// SIG // MTA5MzAxODIyMjVaFw0zMDA5MzAxODMyMjVaMHwxCzAJ
// SIG // BgNVBAYTAlVTMRMwEQYDVQQIEwpXYXNoaW5ndG9uMRAw
// SIG // DgYDVQQHEwdSZWRtb25kMR4wHAYDVQQKExVNaWNyb3Nv
// SIG // ZnQgQ29ycG9yYXRpb24xJjAkBgNVBAMTHU1pY3Jvc29m
// SIG // dCBUaW1lLVN0YW1wIFBDQSAyMDEwMIICIjANBgkqhkiG
// SIG // 9w0BAQEFAAOCAg8AMIICCgKCAgEA5OGmTOe0ciELeaLL
// SIG // 1yR5vQ7VgtP97pwHB9KpbE51yMo1V/YBf2xK4OK9uT4X
// SIG // YDP/XE/HZveVU3Fa4n5KWv64NmeFRiMMtY0Tz3cywBAY
// SIG // 6GB9alKDRLemjkZrBxTzxXb1hlDcwUTIcVxRMTegCjhu
// SIG // je3XD9gmU3w5YQJ6xKr9cmmvHaus9ja+NSZk2pg7uhp7
// SIG // M62AW36MEBydUv626GIl3GoPz130/o5Tz9bshVZN7928
// SIG // jaTjkY+yOSxRnOlwaQ3KNi1wjjHINSi947SHJMPgyY9+
// SIG // tVSP3PoFVZhtaDuaRr3tpK56KTesy+uDRedGbsoy1cCG
// SIG // MFxPLOJiss254o2I5JasAUq7vnGpF1tnYN74kpEeHT39
// SIG // IM9zfUGaRnXNxF803RKJ1v2lIH1+/NmeRd+2ci/bfV+A
// SIG // utuqfjbsNkz2K26oElHovwUDo9Fzpk03dJQcNIIP8BDy
// SIG // t0cY7afomXw/TNuvXsLz1dhzPUNOwTM5TI4CvEJoLhDq
// SIG // hFFG4tG9ahhaYQFzymeiXtcodgLiMxhy16cg8ML6EgrX
// SIG // Y28MyTZki1ugpoMhXV8wdJGUlNi5UPkLiWHzNgY1GIRH
// SIG // 29wb0f2y1BzFa/ZcUlFdEtsluq9QBXpsxREdcu+N+VLE
// SIG // hReTwDwV2xo3xwgVGD94q0W29R6HXtqPnhZyacaue7e3
// SIG // PmriLq0CAwEAAaOCAd0wggHZMBIGCSsGAQQBgjcVAQQF
// SIG // AgMBAAEwIwYJKwYBBAGCNxUCBBYEFCqnUv5kxJq+gpE8
// SIG // RjUpzxD/LwTuMB0GA1UdDgQWBBSfpxVdAF5iXYP05dJl
// SIG // pxtTNRnpcjBcBgNVHSAEVTBTMFEGDCsGAQQBgjdMg30B
// SIG // ATBBMD8GCCsGAQUFBwIBFjNodHRwOi8vd3d3Lm1pY3Jv
// SIG // c29mdC5jb20vcGtpb3BzL0RvY3MvUmVwb3NpdG9yeS5o
// SIG // dG0wEwYDVR0lBAwwCgYIKwYBBQUHAwgwGQYJKwYBBAGC
// SIG // NxQCBAweCgBTAHUAYgBDAEEwCwYDVR0PBAQDAgGGMA8G
// SIG // A1UdEwEB/wQFMAMBAf8wHwYDVR0jBBgwFoAU1fZWy4/o
// SIG // olxiaNE9lJBb186aGMQwVgYDVR0fBE8wTTBLoEmgR4ZF
// SIG // aHR0cDovL2NybC5taWNyb3NvZnQuY29tL3BraS9jcmwv
// SIG // cHJvZHVjdHMvTWljUm9vQ2VyQXV0XzIwMTAtMDYtMjMu
// SIG // Y3JsMFoGCCsGAQUFBwEBBE4wTDBKBggrBgEFBQcwAoY+
// SIG // aHR0cDovL3d3dy5taWNyb3NvZnQuY29tL3BraS9jZXJ0
// SIG // cy9NaWNSb29DZXJBdXRfMjAxMC0wNi0yMy5jcnQwDQYJ
// SIG // KoZIhvcNAQELBQADggIBAJ1VffwqreEsH2cBMSRb4Z5y
// SIG // S/ypb+pcFLY+TkdkeLEGk5c9MTO1OdfCcTY/2mRsfNB1
// SIG // OW27DzHkwo/7bNGhlBgi7ulmZzpTTd2YurYeeNg2Lpyp
// SIG // glYAA7AFvonoaeC6Ce5732pvvinLbtg/SHUB2RjebYIM
// SIG // 9W0jVOR4U3UkV7ndn/OOPcbzaN9l9qRWqveVtihVJ9Ak
// SIG // vUCgvxm2EhIRXT0n4ECWOKz3+SmJw7wXsFSFQrP8DJ6L
// SIG // GYnn8AtqgcKBGUIZUnWKNsIdw2FzLixre24/LAl4FOmR
// SIG // sqlb30mjdAy87JGA0j3mSj5mO0+7hvoyGtmW9I/2kQH2
// SIG // zsZ0/fZMcm8Qq3UwxTSwethQ/gpY3UA8x1RtnWN0SCyx
// SIG // TkctwRQEcb9k+SS+c23Kjgm9swFXSVRk2XPXfx5bRAGO
// SIG // WhmRaw2fpCjcZxkoJLo4S5pu+yFUa2pFEUep8beuyOiJ
// SIG // Xk+d0tBMdrVXVAmxaQFEfnyhYWxz/gq77EFmPWn9y8FB
// SIG // SX5+k77L+DvktxW/tM4+pTFRhLy/AsGConsXHRWJjXD+
// SIG // 57XQKBqJC4822rpM+Zv/Cuk0+CQ1ZyvgDbjmjJnW4SLq
// SIG // 8CdCPSWU5nR0W2rRnj7tfqAxM328y+l7vzhwRNGQ8cir
// SIG // Ooo6CGJ/2XBjU02N7oJtpQUQwXEGahC0HVUzWLOhcGby
// SIG // oYIDTTCCAjUCAQEwgfmhgdGkgc4wgcsxCzAJBgNVBAYT
// SIG // AlVTMRMwEQYDVQQIEwpXYXNoaW5ndG9uMRAwDgYDVQQH
// SIG // EwdSZWRtb25kMR4wHAYDVQQKExVNaWNyb3NvZnQgQ29y
// SIG // cG9yYXRpb24xJTAjBgNVBAsTHE1pY3Jvc29mdCBBbWVy
// SIG // aWNhIE9wZXJhdGlvbnMxJzAlBgNVBAsTHm5TaGllbGQg
// SIG // VFNTIEVTTjpGMDAyLTA1RTAtRDk0NzElMCMGA1UEAxMc
// SIG // TWljcm9zb2Z0IFRpbWUtU3RhbXAgU2VydmljZaIjCgEB
// SIG // MAcGBSsOAwIaAxUA1bB/adbSZ/pK8AjL6joVb1623rSg
// SIG // gYMwgYCkfjB8MQswCQYDVQQGEwJVUzETMBEGA1UECBMK
// SIG // V2FzaGluZ3RvbjEQMA4GA1UEBxMHUmVkbW9uZDEeMBwG
// SIG // A1UEChMVTWljcm9zb2Z0IENvcnBvcmF0aW9uMSYwJAYD
// SIG // VQQDEx1NaWNyb3NvZnQgVGltZS1TdGFtcCBQQ0EgMjAx
// SIG // MDANBgkqhkiG9w0BAQsFAAIFAOzhjJYwIhgPMjAyNTEy
// SIG // MDgxNzQyNDZaGA8yMDI1MTIwOTE3NDI0NlowdDA6Bgor
// SIG // BgEEAYRZCgQBMSwwKjAKAgUA7OGMlgIBADAHAgEAAgIN
// SIG // 4DAHAgEAAgIS9TAKAgUA7OLeFgIBADA2BgorBgEEAYRZ
// SIG // CgQCMSgwJjAMBgorBgEEAYRZCgMCoAowCAIBAAIDB6Eg
// SIG // oQowCAIBAAIDAYagMA0GCSqGSIb3DQEBCwUAA4IBAQCY
// SIG // q1TBa0lbOTphOCc17lDHpF666tNFtr/+ssqxbA3hAMvv
// SIG // 3sLmofw+XvdiFVipd99IoTdAL0hDhpvSEDMooWN/KyYs
// SIG // 30U0uLcYzqoGRRmSqE3n9sZ+R+i4RBhy2snEHLHqS5m4
// SIG // J08r4xKlc1nMBz1oej2H9JM+YhEYcl+yaqU4yvws77Pt
// SIG // eVNafga4kkESky4CzCtQAx+U/nfc0RZ4Z1RpR9ZcA7K1
// SIG // Hdc5t/UA4mcbi4yru4ONW0KqdBOMtfi3tAdjO2bR+AR+
// SIG // x4dIHC/f9XZwb+jWuBFyhO61nmPNLbLe2AZKNzlBpv6d
// SIG // 2IN7BNrBSKsjiKeABfsmVH4nHtdVn4fhMYIEDTCCBAkC
// SIG // AQEwgZMwfDELMAkGA1UEBhMCVVMxEzARBgNVBAgTCldh
// SIG // c2hpbmd0b24xEDAOBgNVBAcTB1JlZG1vbmQxHjAcBgNV
// SIG // BAoTFU1pY3Jvc29mdCBDb3Jwb3JhdGlvbjEmMCQGA1UE
// SIG // AxMdTWljcm9zb2Z0IFRpbWUtU3RhbXAgUENBIDIwMTAC
// SIG // EzMAAAIFPHVsgkSHzf4AAQAAAgUwDQYJYIZIAWUDBAIB
// SIG // BQCgggFKMBoGCSqGSIb3DQEJAzENBgsqhkiG9w0BCRAB
// SIG // BDAvBgkqhkiG9w0BCQQxIgQgVbJG0vCd5X9Z3TIXz3/w
// SIG // zOZgkwhdald80fzP30L0zzkwgfoGCyqGSIb3DQEJEAIv
// SIG // MYHqMIHnMIHkMIG9BCCADQM93HmNLpoXVi0drCaatDj6
// SIG // rSQ0wGEZox1ZMBFvSDCBmDCBgKR+MHwxCzAJBgNVBAYT
// SIG // AlVTMRMwEQYDVQQIEwpXYXNoaW5ndG9uMRAwDgYDVQQH
// SIG // EwdSZWRtb25kMR4wHAYDVQQKExVNaWNyb3NvZnQgQ29y
// SIG // cG9yYXRpb24xJjAkBgNVBAMTHU1pY3Jvc29mdCBUaW1l
// SIG // LVN0YW1wIFBDQSAyMDEwAhMzAAACBTx1bIJEh83+AAEA
// SIG // AAIFMCIEIMc54Lk/bAVpDklHpK7sFhDzrNNT5ZWvTiE3
// SIG // xZG8tNxwMA0GCSqGSIb3DQEBCwUABIICAAb56A+EbXFc
// SIG // A0NerPXRTrPBc3NxjFGNb2Z0jkQV0iJ9U+s4IST0fonG
// SIG // llLuwtXcJ4lCoWBMUi8ylOx2gLMiLkx/ZvEysQModllu
// SIG // p8e14OsF3gbOIvV91H65evwpZUkqKxjYqMYmanQKe5WD
// SIG // zFftKjFxBrtO7G0G6bs/G/7fKXTq1kGnRuEPvzTa5UkQ
// SIG // fsuQ6UlsAYlxNJsICo2u46g29VD/7kScAniNenMvTp8v
// SIG // f+qiEvmL9dtFxV5gth8/IZSBivZhEg6Qg6C7TOBr80rJ
// SIG // eczHdEMYbllRS2f7AW6wgSU4ytCBWJ7epIbc2g/YjqcG
// SIG // k6do98EsSJrcTGFHGollAtUNLpvljxy6hf/0KSgTZyIO
// SIG // f4oTkmUfFf9dO9ZWFeS28PzrV6Ku52dTyx8yb04Gtaix
// SIG // 7UjIi7OKruXPTI+Lv6wA+isXWTdTUbFst8SdGGa6/5h1
// SIG // ihhqFVPvir8EvbKX40B7toBbvL9VchuYj0vCnzyBTVoh
// SIG // P/iQKtOM1wTT18j6TZAZi9gtzr/GQ5m3t5TMs1wjStfG
// SIG // nymFiY+gmyDnbUkV4U0s1HxQ4sBPslQq9OGWvErZ+KQk
// SIG // oh1AqbOOEF6GCNLFdUpqjMQsoYzQtlqF7U/lizVD2Lik
// SIG // IVK9+kExxyt6ooBuckb4SxN0gr1HlS1RQyC1gwBhNEzS
// SIG // q+Q/0SwkqB3L
// SIG // End signature block
