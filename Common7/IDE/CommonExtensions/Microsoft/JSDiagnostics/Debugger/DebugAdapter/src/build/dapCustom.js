"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/build/dapCustom.ts
var dapCustom_exports = {};
__export(dapCustom_exports, {
  default: () => dapCustom_default
});
module.exports = __toCommonJS(dapCustom_exports);
var upperFirst = (x) => x.slice(0, 1).toUpperCase() + x.slice(1);
var makeEvent = (name, description, params) => ({
  [`${upperFirst(name)}Event`]: {
    allOf: [
      { $ref: "#/definitions/Event" },
      {
        type: "object",
        description,
        properties: {
          event: {
            type: "string",
            enum: [name]
          },
          body: {
            type: "object",
            ...params
          }
        },
        required: ["event", "body"]
      }
    ]
  }
});
var makeRequest = (name, description, args = {}, response) => ({
  [`${upperFirst(name)}Request`]: {
    allOf: [
      { $ref: "#/definitions/Request" },
      {
        type: "object",
        description,
        properties: {
          command: {
            type: "string",
            enum: [name]
          },
          arguments: {
            $ref: `#/definitions/${upperFirst(name)}Arguments`
          }
        },
        required: ["command", "arguments"]
      }
    ]
  },
  [`${upperFirst(name)}Arguments`]: {
    type: "object",
    description: `Arguments for '${name}' request.`,
    ...args
  },
  [`${upperFirst(name)}Response`]: {
    allOf: [
      { $ref: "#/definitions/Response" },
      {
        type: "object",
        description: `Response to '${name}' request.`,
        ...response && {
          properties: {
            body: {
              type: "object",
              ...response
            }
          },
          required: ["body"]
        }
      }
    ]
  }
});
var dapCustom = {
  definitions: {
    ...makeRequest("setCustomBreakpoints", "Sets the enabled custom breakpoints.", {
      properties: {
        ids: {
          type: "array",
          items: {
            type: "string"
          },
          description: "Id of breakpoints that should be enabled."
        },
        xhr: {
          type: "array",
          items: {
            type: "string"
          },
          description: "strings of XHR breakpoints that should be enabled."
        }
      },
      required: ["ids", "xhr"]
    }),
    ...makeRequest("prettyPrintSource", "Pretty prints source for debugging.", {
      properties: {
        source: {
          $ref: "#/definitions/Source",
          description: "Source to be pretty printed."
        },
        line: {
          type: "integer",
          description: "Line number of currently selected location to reveal after pretty printing. If not present, nothing is revealed."
        },
        column: {
          type: "integer",
          description: "Column number of currently selected location to reveal after pretty printing."
        }
      },
      required: ["source"]
    }, {
      properties: {
        didReveal: {
          type: "boolean",
          description: "Whether the editor was revealed after pretty printing."
        },
        source: {
          $ref: "#/definitions/Source",
          description: "Pretty printed source."
        }
      }
    }),
    ...makeRequest("toggleSkipFileStatus", "Toggle skip status of file.", {
      properties: {
        resource: {
          type: "string",
          description: "Url of file to be skipped."
        },
        sourceReference: {
          type: "number",
          description: "Source reference number of file."
        }
      }
    }),
    ...makeEvent("revealLocationRequested", "A request to reveal a certain location in the UI.", {
      properties: {
        source: {
          $ref: "#/definitions/Source",
          description: "The source to reveal."
        },
        line: {
          type: "integer",
          description: "The line number to reveal."
        },
        column: {
          type: "integer",
          description: "The column number to reveal."
        }
      },
      required: ["source"]
    }),
    ...makeEvent("copyRequested", "A request to copy a certain string to clipboard.", {
      properties: {
        text: {
          type: "string",
          description: "Text to copy."
        }
      },
      required: ["text"]
    }),
    ...makeEvent(
      "longPrediction",
      "An event sent when breakpoint prediction takes a significant amount of time.",
      {}
    ),
    ...makeEvent(
      "launchBrowserInCompanion",
      "Request to launch a browser in the companion extension within the UI.",
      {
        required: ["type", "params", "serverPort", "launchId"],
        properties: {
          type: {
            type: "string",
            enum: ["chrome", "edge"],
            description: "Type of browser to launch"
          },
          launchId: {
            type: "number",
            description: "Incrementing ID to refer to this browser launch request"
          },
          serverPort: {
            type: "number",
            description: "Local port the debug server is listening on"
          },
          path: {
            type: "string",
            description: "Server path to connect to"
          },
          browserArgs: {
            type: "array",
            items: {
              type: "string"
            }
          },
          attach: {
            type: "object",
            required: ["host", "port"],
            properties: {
              host: { type: "string" },
              port: { type: "number" }
            }
          },
          params: {
            type: "object",
            description: "Original launch parameters for the debug session"
          }
        }
      }
    ),
    ...makeEvent("killCompanionBrowser", "Kills a launched browser companion.", {
      required: ["launchId"],
      properties: {
        launchId: {
          type: "number",
          description: "Incrementing ID to refer to this browser launch request"
        }
      }
    }),
    ...makeRequest("startProfile", "Starts taking a profile of the target.", {
      properties: {
        stopAtBreakpoint: {
          type: "array",
          items: {
            type: "number"
          },
          description: "Breakpoints where we should stop once hit."
        },
        type: {
          type: "string",
          description: "Type of profile that should be taken"
        },
        params: {
          type: "object",
          description: "Additional arguments for the type of profiler"
        }
      },
      required: ["file", "type"]
    }),
    ...makeRequest("stopProfile", "Stops a running profile."),
    ...makeEvent("profileStarted", "Fired when a profiling state changes.", {
      required: ["type", "file"],
      properties: {
        type: {
          type: "string",
          description: "Type of running profile"
        },
        file: {
          type: "string",
          description: "Location where the profile is saved."
        }
      }
    }),
    ...makeEvent("profilerStateUpdate", "Fired when a profiling state changes.", {
      required: ["label", "running"],
      properties: {
        label: {
          type: "string",
          description: "Description of the current state"
        },
        running: {
          type: "boolean",
          description: "Set to false if the profile has now ended"
        }
      }
    }),
    ...makeRequest(
      "launchVSCode",
      "Launches a VS Code extension host in debug mode.",
      {
        required: ["args", "env"],
        properties: {
          args: {
            type: "array",
            items: {
              $ref: "#/definitions/LaunchVSCodeArgument"
            }
          },
          env: {
            type: "object"
          },
          debugRenderer: {
            type: "boolean"
          }
        }
      },
      {
        properties: {
          rendererDebugPort: {
            type: "number"
          }
        }
      }
    ),
    LaunchVSCodeArgument: {
      type: "object",
      description: 'This interface represents a single command line argument split into a "prefix" and a "path" half. The optional "prefix" contains arbitrary text and the optional "path" contains a file system path. Concatenating both results in the original command line argument.',
      properties: {
        path: {
          type: "string"
        },
        prefix: {
          type: "string"
        }
      }
    },
    ...makeRequest("launchUnelevated", "Launches a VS Code extension host in debug mode.", {
      properties: {
        process: {
          type: "string"
        },
        args: {
          type: "array",
          items: {
            type: "string"
          }
        }
      }
    }),
    ...makeRequest(
      "remoteFileExists",
      "Check if file exists on remote file system, used in VS.",
      {
        properties: {
          localFilePath: {
            type: "string"
          }
        }
      },
      {
        required: ["doesExists"],
        properties: {
          doesExists: {
            type: "boolean",
            description: "Does the file exist on the remote file system."
          }
        }
      }
    ),
    ...makeRequest(
      "remoteFileExists",
      "Check if file exists on remote file system, used in VS.",
      {
        properties: {
          localFilePath: {
            type: "string"
          }
        }
      },
      {
        required: ["doesExists"],
        properties: {
          doesExists: {
            type: "boolean",
            description: "Does the file exist on the remote file system."
          }
        }
      }
    ),
    ...makeRequest("revealPage", "Focuses the browser page or tab associated with the session."),
    ...makeRequest("startSelfProfile", "Starts profiling the extension itself. Used by VS.", {
      required: ["file"],
      properties: {
        file: {
          description: "File where the profile should be saved",
          type: "string"
        }
      }
    }),
    ...makeRequest("stopSelfProfile", "Stops profiling the extension itself. Used by VS."),
    ...makeRequest(
      "getPerformance",
      "Requests that we get performance information from the runtime.",
      {},
      {
        properties: {
          metrics: {
            type: "object",
            description: "Response to 'GetPerformance' request. A key-value list of runtime-dependent details."
          },
          error: {
            description: "Optional error from the adapter",
            type: "string"
          }
        }
      }
    ),
    ...makeEvent(
      "suggestDisableSourcemap",
      "Fired when requesting a missing source from a sourcemap. UI will offer to disable the sourcemap.",
      {
        properties: {
          source: {
            $ref: "#/definitions/Source",
            description: "Source to be pretty printed."
          }
        },
        required: ["source"]
      }
    ),
    ...makeRequest(
      "disableSourcemap",
      "Disables the sourcemapped source and refreshes the stacktrace if paused.",
      {
        properties: {
          source: {
            $ref: "#/definitions/Source",
            description: "Source to be pretty printed."
          }
        },
        required: ["source"]
      }
    ),
    ...makeRequest(
      "createDiagnostics",
      "Generates diagnostic information for the debug session.",
      {
        properties: {
          fromSuggestion: {
            type: "boolean",
            description: "Whether the tool is opening from a prompt"
          }
        }
      },
      {
        properties: {
          file: {
            type: "string",
            description: "Location of the generated report on disk"
          }
        },
        required: ["file"]
      }
    ),
    ...makeRequest(
      "saveDiagnosticLogs",
      "Saves recent diagnostic logs for the debug session.",
      {
        properties: {
          toFile: {
            type: "string",
            description: "File where logs should be saved"
          }
        },
        required: ["toFile"]
      },
      {}
    ),
    ...makeEvent(
      "suggestDiagnosticTool",
      "Shows a prompt to the user suggesting they use the diagnostic tool if breakpoints don't bind.",
      {}
    ),
    ...makeEvent("openDiagnosticTool", "Opens the diagnostic tool if breakpoints don't bind.", {
      properties: {
        file: {
          type: "string",
          description: "Location of the generated report on disk"
        }
      },
      required: ["file"]
    }),
    ...makeRequest(
      "requestCDPProxy",
      "Request WebSocket connection information on a proxy for this debug sessions CDP connection.",
      void 0,
      {
        required: ["host", "port", "path"],
        properties: {
          host: {
            type: "string",
            description: "Name of the host, on which the CDP proxy is available through a WebSocket."
          },
          port: {
            type: "number",
            description: "Port on the host, under which the CDP proxy is available through a WebSocket."
          },
          path: {
            type: "string",
            description: "Websocket path to connect to."
          }
        }
      }
    ),
    CallerLocation: {
      type: "object",
      required: ["line", "column", "source"],
      properties: {
        line: {
          type: "integer"
        },
        column: {
          type: "integer"
        },
        source: {
          $ref: "#/definitions/Source",
          description: "Source to be pretty printed."
        }
      }
    },
    ExcludedCaller: {
      type: "object",
      required: ["target", "caller"],
      properties: {
        target: {
          $ref: "#/definitions/CallerLocation"
        },
        caller: {
          $ref: "#/definitions/CallerLocation"
        }
      }
    },
    ...makeRequest("setExcludedCallers", "Adds an excluded caller/target pair.", {
      properties: {
        callers: {
          type: "array",
          items: {
            $ref: "#/definitions/ExcludedCaller"
          }
        }
      },
      required: ["callers"]
    }),
    ...makeRequest("setSourceMapStepping", "Configures whether source map stepping is enabled.", {
      properties: {
        enabled: {
          type: "boolean"
        }
      },
      required: ["enabled"]
    }),
    ...makeRequest("setDebuggerProperty", "Sets debugger properties.", {
      properties: {
        params: {
          $ref: "#/definitions/SetDebuggerPropertyParams"
        }
      },
      required: ["params"]
    }),
    SetDebuggerPropertyParams: {
      type: "object",
      description: 'Arguments for "setDebuggerProperty" request. Properties are determined by debugger.'
    },
    ...makeRequest(
      "capabilitiesExtended",
      "The event indicates that one or more capabilities have changed.",
      {
        properties: {
          params: {
            $ref: "#/definitions/CapabilitiesExtended"
          }
        },
        required: ["params"]
      }
    ),
    CapabilitiesExtended: {
      allOf: [
        { $ref: "#/definitions/Capabilities" },
        {
          type: "object",
          description: "Extension of Capabilities defined in public DAP",
          properties: {
            supportsDebuggerProperties: {
              type: "boolean"
            },
            supportsEvaluationOptions: {
              type: "boolean"
            },
            supportsSetSymbolOptions: {
              type: "boolean",
              description: "The debug adapter supports the set symbol options request"
            }
          }
        }
      ]
    },
    ...makeRequest("evaluationOptions", "Used by evaluate and variables.", {
      properties: {
        evaluateParams: {
          $ref: "#/definitions/EvaluateParamsExtended"
        },
        variablesParams: {
          $ref: "#/definitions/VariablesParamsExtended"
        },
        stackTraceParams: {
          $ref: "#/definitions/StackTraceParamsExtended"
        }
      }
    }),
    EvaluationOptions: {
      type: "object",
      description: 'Options passed to expression evaluation commands ("evaluate" and "variables") to control how the evaluation occurs.',
      properties: {
        treatAsStatement: {
          type: "boolean",
          description: "Evaluate the expression as a statement."
        },
        allowImplicitVars: {
          type: "boolean",
          description: "Allow variables to be declared as part of the expression."
        },
        noSideEffects: {
          type: "boolean",
          description: "Evaluate without side effects."
        },
        noFuncEval: {
          type: "boolean",
          description: "Exclude funceval during evaluation."
        },
        noToString: {
          type: "boolean",
          description: "Exclude calling `ToString` during evaluation."
        },
        forceEvaluationNow: {
          type: "boolean",
          description: "Evaluation should take place immediately if possible."
        },
        forceRealFuncEval: {
          type: "boolean",
          description: "Exclude interpretation from evaluation methods."
        },
        runAllThreads: {
          type: "boolean",
          description: "Allow all threads to run during the evaluation."
        },
        rawStructures: {
          type: "boolean",
          description: "The 'raw' view of objects and structions should be shown - visualization improvements should be disabled."
        },
        filterToFavorites: {
          type: "boolean",
          description: "Variables responses containing favorites should be filtered to only those items"
        },
        simpleDisplayString: {
          type: "boolean",
          description: "Auto generated display strings for variables with favorites should not include field names."
        }
      }
    },
    EvaluateParamsExtended: {
      allOf: [
        { $ref: "#/definitions/EvaluateParams" },
        {
          type: "object",
          description: "Extension of EvaluateParams",
          properties: {
            evaluationOptions: {
              $ref: "#/definitions/EvaluationOptions"
            }
          }
        }
      ]
    },
    VariablesParamsExtended: {
      allOf: [
        { $ref: "#/definitions/VariablesParams" },
        {
          type: "object",
          description: "Extension of VariablesParams",
          properties: {
            evaluationOptions: {
              $ref: "#/definitions/EvaluationOptions"
            }
          }
        }
      ]
    },
    StackTraceParamsExtended: {
      allOf: [
        { $ref: "#/definitions/StackTraceParams" },
        {
          type: "object",
          description: "Extension of StackTraceParams",
          properties: {
            noFuncEval: {
              type: "boolean"
            }
          }
        }
      ]
    },
    ...makeRequest("setSymbolOptions", "Sets options for locating symbols."),
    SetSymbolOptionsArguments: {
      type: "object",
      description: 'Arguments for "setSymbolOptions" request. Properties are determined by debugger.'
    },
    ...makeEvent(
      "networkEvent",
      "A wrapped CDP network event. There is little abstraction here because UI interacts literally with CDP at the moment.",
      {
        properties: {
          event: {
            type: "string",
            description: "The CDP network event name"
          },
          data: {
            type: "object",
            description: "The CDP network data"
          }
        },
        required: ["event", "data"]
      }
    ),
    ...makeRequest(
      "networkCall",
      "Makes a network call. There is little abstraction here because UI interacts literally with CDP at the moment.",
      {
        properties: {
          method: {
            type: "string",
            description: "The HTTP method"
          },
          params: {
            type: "object",
            description: "The CDP call parameters"
          }
        },
        required: ["method", "params"]
      },
      {
        type: "object"
      }
    ),
    ...makeRequest(
      "enableNetworking",
      "Attempts to enable networking on the target.",
      {
        properties: {
          mirrorEvents: {
            type: "array",
            items: { type: "string" },
            description: 'CDP network domain events to mirror (e.g. "requestWillBeSent")'
          }
        },
        required: ["mirrorEvents"]
      },
      {
        type: "object"
      }
    ),
    ...makeRequest(
      "getPreferredUILocation",
      "Resolves a compiled location into a preferred source location. May be used by other VS Code extensions.",
      {
        properties: {
          source: {
            $ref: "#/definitions/Source",
            description: "The source to look up. Either source or originalUrl must be set."
          },
          originalUrl: {
            type: "string",
            description: "The original url to look up. Either source or originalUrl must be set."
          },
          line: {
            type: "integer",
            description: "The base-0 line number to look up."
          },
          column: {
            type: "integer",
            description: "The base-0 column number to look up."
          }
        },
        required: ["line", "column"]
      },
      {
        properties: {
          source: {
            $ref: "#/definitions/Source",
            description: "The resolved source."
          },
          line: {
            type: "integer",
            description: "The base-0 line number in the source."
          },
          column: {
            type: "integer",
            description: "The base-0 column number in the source."
          }
        },
        required: ["source", "line", "column"]
      }
    )
  }
};
var dapCustom_default = dapCustom;

// SIG // Begin signature block
// SIG // MIIoKAYJKoZIhvcNAQcCoIIoGTCCKBUCAQExDzANBglg
// SIG // hkgBZQMEAgEFADB3BgorBgEEAYI3AgEEoGkwZzAyBgor
// SIG // BgEEAYI3AgEeMCQCAQEEEBDgyQbOONQRoqMAEEvTUJAC
// SIG // AQACAQACAQACAQACAQAwMTANBglghkgBZQMEAgEFAAQg
// SIG // /ooCUztVwwFw1bRaiMoYBQRkCNqeXZGwqpEGdaPGxIqg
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
// SIG // a/15n8G9bW1qyVJzEw16UM0xghoKMIIaBgIBATCBlTB+
// SIG // MQswCQYDVQQGEwJVUzETMBEGA1UECBMKV2FzaGluZ3Rv
// SIG // bjEQMA4GA1UEBxMHUmVkbW9uZDEeMBwGA1UEChMVTWlj
// SIG // cm9zb2Z0IENvcnBvcmF0aW9uMSgwJgYDVQQDEx9NaWNy
// SIG // b3NvZnQgQ29kZSBTaWduaW5nIFBDQSAyMDExAhMzAAAE
// SIG // hV6Z7A5ZL83XAAAAAASFMA0GCWCGSAFlAwQCAQUAoIGu
// SIG // MBkGCSqGSIb3DQEJAzEMBgorBgEEAYI3AgEEMBwGCisG
// SIG // AQQBgjcCAQsxDjAMBgorBgEEAYI3AgEVMC8GCSqGSIb3
// SIG // DQEJBDEiBCDsBcEgw7zPorT+/xJCTqWHV6VxYJlOuomM
// SIG // QgIhEH2cMTBCBgorBgEEAYI3AgEMMTQwMqAUgBIATQBp
// SIG // AGMAcgBvAHMAbwBmAHShGoAYaHR0cDovL3d3dy5taWNy
// SIG // b3NvZnQuY29tMA0GCSqGSIb3DQEBAQUABIIBAKyBYSYk
// SIG // 0JZAKh1iM8BoMN5+mKBWq9U43Y4anozwntzaXlNYrJn5
// SIG // jq1vlm473o53Z7JbItA0Vcxwja+iyt/blLKNXcAuCURE
// SIG // EQC6kKT0UxqyFl9gpqSntP+L8OWzPGpLv7iY2INFX8XS
// SIG // 90umTNY+hKKncUfeo7l6/KxNCfl9yqUMtWVAB6TcHdyd
// SIG // ps55DoG2u5smaMVm1PAl87s3JsosqraiFy4U0fkNKYAO
// SIG // ZZe+Ls/9jkJWEKRnjlzywMgLfxxq05+R8bLB4+GX3H+a
// SIG // fk7yuLX7Gk/Cq2ngCwwALxSNVik0w58AJHeaht733PAJ
// SIG // dvknJMCkC4wz9FL8cpqFbabvZtahgheUMIIXkAYKKwYB
// SIG // BAGCNwMDATGCF4Awghd8BgkqhkiG9w0BBwKgghdtMIIX
// SIG // aQIBAzEPMA0GCWCGSAFlAwQCAQUAMIIBUgYLKoZIhvcN
// SIG // AQkQAQSgggFBBIIBPTCCATkCAQEGCisGAQQBhFkKAwEw
// SIG // MTANBglghkgBZQMEAgEFAAQgflu76XVlc32pNAkC3Q3F
// SIG // yiMNfEcCDXc4UZkGnVZJdsUCBmijpjXzgxgTMjAyNTA5
// SIG // MTYwOTEyMDkuNjg2WjAEgAIB9KCB0aSBzjCByzELMAkG
// SIG // A1UEBhMCVVMxEzARBgNVBAgTCldhc2hpbmd0b24xEDAO
// SIG // BgNVBAcTB1JlZG1vbmQxHjAcBgNVBAoTFU1pY3Jvc29m
// SIG // dCBDb3Jwb3JhdGlvbjElMCMGA1UECxMcTWljcm9zb2Z0
// SIG // IEFtZXJpY2EgT3BlcmF0aW9uczEnMCUGA1UECxMeblNo
// SIG // aWVsZCBUU1MgRVNOOkYwMDItMDVFMC1EOTQ3MSUwIwYD
// SIG // VQQDExxNaWNyb3NvZnQgVGltZS1TdGFtcCBTZXJ2aWNl
// SIG // oIIR6jCCByAwggUIoAMCAQICEzMAAAIFPHVsgkSHzf4A
// SIG // AQAAAgUwDQYJKoZIhvcNAQELBQAwfDELMAkGA1UEBhMC
// SIG // VVMxEzARBgNVBAgTCldhc2hpbmd0b24xEDAOBgNVBAcT
// SIG // B1JlZG1vbmQxHjAcBgNVBAoTFU1pY3Jvc29mdCBDb3Jw
// SIG // b3JhdGlvbjEmMCQGA1UEAxMdTWljcm9zb2Z0IFRpbWUt
// SIG // U3RhbXAgUENBIDIwMTAwHhcNMjUwMTMwMTk0MjQ5WhcN
// SIG // MjYwNDIyMTk0MjQ5WjCByzELMAkGA1UEBhMCVVMxEzAR
// SIG // BgNVBAgTCldhc2hpbmd0b24xEDAOBgNVBAcTB1JlZG1v
// SIG // bmQxHjAcBgNVBAoTFU1pY3Jvc29mdCBDb3Jwb3JhdGlv
// SIG // bjElMCMGA1UECxMcTWljcm9zb2Z0IEFtZXJpY2EgT3Bl
// SIG // cmF0aW9uczEnMCUGA1UECxMeblNoaWVsZCBUU1MgRVNO
// SIG // OkYwMDItMDVFMC1EOTQ3MSUwIwYDVQQDExxNaWNyb3Nv
// SIG // ZnQgVGltZS1TdGFtcCBTZXJ2aWNlMIICIjANBgkqhkiG
// SIG // 9w0BAQEFAAOCAg8AMIICCgKCAgEAkpLy33e4Bda9sBnc
// SIG // vOQhWFx1AvMsBMg+C0S79FmBF3nmdLuWLiu6dnF1c0Jm
// SIG // Tzh0zfE1qhtkj5VG/uz5XcxQwwJUd71PKYjo5obvax1u
// SIG // NzNnW6K/Y5fYJboc8FHdknIlRmu3/beu7TNyhSkUjFxb
// SIG // RyhdysAQe2laPm9asuafQ1paNjeRRqwahzBFZTcs63h2
// SIG // KAyy/pvH0rKjLv4mFKscyuReEuyGOTXpgAfAfgN0IMFS
// SIG // IuuCiSH3imVHoligk3+KHVID9wEIpcYePD+s+wE+CANH
// SIG // TBLSoWCxbOFvyjQzLGK+yqUDylQnAuRPLgx3SnsLm8s3
// SIG // p5E8cuH39Td4PMoaOT4vQX40dFcra5JqQ33qfCT8HG+A
// SIG // TTiFzqNaX3R2fBL50eyRWRUIqqTGRZTuQgLk2B/Lo3OT
// SIG // 1B5WjACfDRGvUxSUzkgawez0YHof+jSdsbvcsT4f5FTf
// SIG // QRrLPdzAulI6aMXjOMe9G8G8IivEjRyDvA/HKpe1Unr1
// SIG // GG4zeDaIBRcIQQpYaHRP83hj6usuosQ+M+uSB2N88BUG
// SIG // wVV/8Pi/1RzZ/wTBrNjxh55UYzvypPDSKTeLIZBUKgNX
// SIG // zNPH66w0jRGPVSg7abFKQBedWNaEOrSYVjNXd53gl4em
// SIG // /+jfl3hzkQsJ2PNyvqRTDIYPIrF0G+ikZeuZIPF2AXeC
// SIG // cJGyqFUCAwEAAaOCAUkwggFFMB0GA1UdDgQWBBR0elq7
// SIG // Nu2+vsid2xGfaOTXS9Wy8DAfBgNVHSMEGDAWgBSfpxVd
// SIG // AF5iXYP05dJlpxtTNRnpcjBfBgNVHR8EWDBWMFSgUqBQ
// SIG // hk5odHRwOi8vd3d3Lm1pY3Jvc29mdC5jb20vcGtpb3Bz
// SIG // L2NybC9NaWNyb3NvZnQlMjBUaW1lLVN0YW1wJTIwUENB
// SIG // JTIwMjAxMCgxKS5jcmwwbAYIKwYBBQUHAQEEYDBeMFwG
// SIG // CCsGAQUFBzAChlBodHRwOi8vd3d3Lm1pY3Jvc29mdC5j
// SIG // b20vcGtpb3BzL2NlcnRzL01pY3Jvc29mdCUyMFRpbWUt
// SIG // U3RhbXAlMjBQQ0ElMjAyMDEwKDEpLmNydDAMBgNVHRMB
// SIG // Af8EAjAAMBYGA1UdJQEB/wQMMAoGCCsGAQUFBwMIMA4G
// SIG // A1UdDwEB/wQEAwIHgDANBgkqhkiG9w0BAQsFAAOCAgEA
// SIG // DrsZOO29Yu+VfNU8esaNdMTSK+M2cWFX5BeUxatpJ3Tx
// SIG // 4M1ci57LMPxypBGUQoGVaZChCemOI7xubboDIvlo7e4V
// SIG // DEoqZPkaQeYBUL4dcZgBC9n5XoM01hLJ49MKxEqZSOWd
// SIG // 74H9nhlwK/0XKho0qaLh2w9h2PWNxdDpehUQwlfxxBik
// SIG // R859jOa0KRRko2nE+A5KlWJnpvwKzn0r1aI5yhCFvdeF
// SIG // MRrboSUq/YzqOUak1+xiKm7bze84VpXfot18XYXTXH5U
// SIG // M/WIaBakHsQXp6CEYADwLcB+vMXM6/SzAt5fQCxKZ7Lz
// SIG // tEYij1xeJdtvzn3BX32qYZ5f0w8JIiX8TsgDH1Bd8SPf
// SIG // t4s09Vl9ghbNkWjgKt3XKIcicPsURtBPMJAh6pFeewW1
// SIG // ARMy1/C/ZRidQ6MWDaaA1+4kMyfUHZMqYuX7++9xNwof
// SIG // APraMXhaehYn0GcgnPCHCAZR8mpOjG0+mE1UDYEP4fBR
// SIG // fkuTqj+whAhbyB9irdj9BpTrvQtAX2rIZ046HZrWRWbK
// SIG // bVL4q5P9hziy4wYjIw8CbEABQMybs+GbU8qK67xEddBp
// SIG // f5m5lYh6obzQAn08z4i34w4Mr6fbO/2x7vwmpSpnoiVC
// SIG // xo4f5cAI+d9faYILBiam4SeBWxXPqFOc3325v6yo1WfJ
// SIG // MTQ94ptdEKeNZ9rf6qcj+hEwggdxMIIFWaADAgECAhMz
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
// SIG // ahC0HVUzWLOhcGbyoYIDTTCCAjUCAQEwgfmhgdGkgc4w
// SIG // gcsxCzAJBgNVBAYTAlVTMRMwEQYDVQQIEwpXYXNoaW5n
// SIG // dG9uMRAwDgYDVQQHEwdSZWRtb25kMR4wHAYDVQQKExVN
// SIG // aWNyb3NvZnQgQ29ycG9yYXRpb24xJTAjBgNVBAsTHE1p
// SIG // Y3Jvc29mdCBBbWVyaWNhIE9wZXJhdGlvbnMxJzAlBgNV
// SIG // BAsTHm5TaGllbGQgVFNTIEVTTjpGMDAyLTA1RTAtRDk0
// SIG // NzElMCMGA1UEAxMcTWljcm9zb2Z0IFRpbWUtU3RhbXAg
// SIG // U2VydmljZaIjCgEBMAcGBSsOAwIaAxUA1bB/adbSZ/pK
// SIG // 8AjL6joVb1623rSggYMwgYCkfjB8MQswCQYDVQQGEwJV
// SIG // UzETMBEGA1UECBMKV2FzaGluZ3RvbjEQMA4GA1UEBxMH
// SIG // UmVkbW9uZDEeMBwGA1UEChMVTWljcm9zb2Z0IENvcnBv
// SIG // cmF0aW9uMSYwJAYDVQQDEx1NaWNyb3NvZnQgVGltZS1T
// SIG // dGFtcCBQQ0EgMjAxMDANBgkqhkiG9w0BAQsFAAIFAOxz
// SIG // C8UwIhgPMjAyNTA5MTUyMjAzNDlaGA8yMDI1MDkxNjIy
// SIG // MDM0OVowdDA6BgorBgEEAYRZCgQBMSwwKjAKAgUA7HML
// SIG // xQIBADAHAgEAAgIzcjAHAgEAAgISKjAKAgUA7HRdRQIB
// SIG // ADA2BgorBgEEAYRZCgQCMSgwJjAMBgorBgEEAYRZCgMC
// SIG // oAowCAIBAAIDB6EgoQowCAIBAAIDAYagMA0GCSqGSIb3
// SIG // DQEBCwUAA4IBAQBXWJX/mxawrQ2rohaEL65UY+pmRe9z
// SIG // 2PUajTOyICW3P8HGeSp9vTTqXeFUA/e/rXXGMBiXZ7gG
// SIG // Ao2dYRa3KHAO5tkcE0LY73JrmGLgpTrwzU6kKFEXEpin
// SIG // 1ePiouCTi4q68CONlLrqCZJDryp6eZP6dEJupHEryN7L
// SIG // EFlEhNXrydN8BmoQlLir/Y8Wh/8Oa2WUmBFXJUhsjDHn
// SIG // F+YDLRwhrctVGFw8kmNZd7moTwsfQiaQ+K0CTllr//z/
// SIG // hK5KQ14dM06dtUAv98VmCRk8FX8w2obAKJ3/Hhkve8fU
// SIG // 8w3vfYMD1nyBF8cldJJYZDjf4mgUoE1zqV30HXoX28e5
// SIG // tzBeMYIEDTCCBAkCAQEwgZMwfDELMAkGA1UEBhMCVVMx
// SIG // EzARBgNVBAgTCldhc2hpbmd0b24xEDAOBgNVBAcTB1Jl
// SIG // ZG1vbmQxHjAcBgNVBAoTFU1pY3Jvc29mdCBDb3Jwb3Jh
// SIG // dGlvbjEmMCQGA1UEAxMdTWljcm9zb2Z0IFRpbWUtU3Rh
// SIG // bXAgUENBIDIwMTACEzMAAAIFPHVsgkSHzf4AAQAAAgUw
// SIG // DQYJYIZIAWUDBAIBBQCgggFKMBoGCSqGSIb3DQEJAzEN
// SIG // BgsqhkiG9w0BCRABBDAvBgkqhkiG9w0BCQQxIgQgiQ2u
// SIG // 7rV1Sbxtsw5m86Mx6b5LD3LJ45Gx2nfd0vFOeI0wgfoG
// SIG // CyqGSIb3DQEJEAIvMYHqMIHnMIHkMIG9BCCADQM93HmN
// SIG // LpoXVi0drCaatDj6rSQ0wGEZox1ZMBFvSDCBmDCBgKR+
// SIG // MHwxCzAJBgNVBAYTAlVTMRMwEQYDVQQIEwpXYXNoaW5n
// SIG // dG9uMRAwDgYDVQQHEwdSZWRtb25kMR4wHAYDVQQKExVN
// SIG // aWNyb3NvZnQgQ29ycG9yYXRpb24xJjAkBgNVBAMTHU1p
// SIG // Y3Jvc29mdCBUaW1lLVN0YW1wIFBDQSAyMDEwAhMzAAAC
// SIG // BTx1bIJEh83+AAEAAAIFMCIEICf7ppIGvfoA+IhRjx7x
// SIG // XH2N1M0OSNlBlAZG6ujoz73DMA0GCSqGSIb3DQEBCwUA
// SIG // BIICAGo4BNKaWzWQkhY5XN3rdj9UrF3VbfnIRP2mQbcn
// SIG // e0KuPaYHU2HGYfDg0EoTgaiToATMIXxc6Su+ozGRVZdP
// SIG // +X5uu5lmU501HSwPkDXyWbm/DB2enGWFnndjXistBkdj
// SIG // QejSxxtjcI4ni0504uljwevGqD6Xbb756cshRcqpG9Cj
// SIG // 9XZPef9WviKUwTMW3eN3km5ZOG1KFLccikjDyh1Zinge
// SIG // bviJugaxhsuc95X+vr1S6bH+0rogvkiJZRa7MU0Ba5Ba
// SIG // OB6/89KM9xuOKN6CCWplv3XM79TpstjKfq82f6IbC8Jd
// SIG // Fg9k1TITOhTgpWmM27hk6H/TVZP2qxnXn6Aqmwg6qw0j
// SIG // bQNex1V/ubZUoqgWOUrelAhGqWhwKtst3mp+DiMK+dVW
// SIG // g6SGHchS2gISgce5EqBKPHRrNzaBDNLYCCcp6lODc5Sb
// SIG // HLCiPAIL4nWCAcdBRLqen5y/9gKFX1a1QgA0BckgQrur
// SIG // Yqs+0TVyWyZyAXZ8/NCdTV6qN9E0VSGviXSmiJRH6LJg
// SIG // DbAn71xX3t0/UyF7+WmBEykbtI8wgxgI7nrmYGRv/OGN
// SIG // Teqpo+ba7Z5Jae21qgrIlQx3hE90Ih8Qa1YitV6dp1rk
// SIG // wPjB0R+deowNei3KOu4KM702+2Q+MRBHV4q1Bsfegl2G
// SIG // /NeZNpGDSkJgYeIJTh0yFE3Cuh0m
// SIG // End signature block
