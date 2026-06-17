"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.MS_TO_SECONDS = exports.DOUBLE_CHECK_INTERVAL = exports.SendStateToCustomServiceLogMap = exports
    .networkDetectionEntries = void 0, exports.networkDetectionEntries = [{
        NameLocalKey: "NetworkDetection_Proxy",
        Type: 0
    }, {
        NameLocalKey: "NetworkDetection_Domain",
        Type: 1
    }, {
        NameLocalKey: "NetworkDetection_Ping",
        Type: 2
    }, {
        NameLocalKey: "NetworkDetection_Http",
        Type: 3
    }, {
        NameLocalKey: "NetworkDetection_Udp",
        Type: 4
    }, {
        NameLocalKey: "NetworkDetection_Route_Detection",
        Type: 5
    }], exports.SendStateToCustomServiceLogMap = new Map([
        [0, 6],
        [1, 5],
        [2, 4],
        [3, 3],
        [4, 2],
        [5, 1]
    ]), exports.DOUBLE_CHECK_INTERVAL = 5, exports.MS_TO_SECONDS = .001;
//# sourceMappingURL=LauncherNetworkDetectionDefine.js.map
