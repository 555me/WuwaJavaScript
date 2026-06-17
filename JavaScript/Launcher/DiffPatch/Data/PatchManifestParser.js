"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PatchManifestParser = void 0;
const LauncherLog_1 = require("../../Util/LauncherLog"),
    LauncherSerialize_1 = require("../../Util/LauncherSerialize"),
    PatchManifest_1 = require("./PatchManifest");
class CheckParserVersion {
    constructor() {
        this.Pv = 0
    }
}
class PatchManifestParser {
    static ParseOld(e) {
        try {
            var r, a = LauncherSerialize_1.LauncherJson.Parse(e);
            return "number" == typeof a.Pv && 1 === a.Pv ? (r = a, PatchManifest_1.PatchManifestJson.Convert(r)) : a
        } catch (e) {
            throw e instanceof Error ? LauncherLog_1.LauncherLog.ErrorWithStack(
                    "PatchManifestParser ParseOld config failed!", e, ["err", e.message]) : "string" == typeof e ?
                LauncherLog_1.LauncherLog.Error("PatchManifestParser ParseOld config failed!", ["errInfo", e]) :
                LauncherLog_1.LauncherLog.Error("PatchManifestParser ParseOld config failed!", ["error",
                    "unknown exception"
                ]), e
        }
    }
    static ParseNew(e) {
        try {
            var r, a = LauncherSerialize_1.LauncherJson.Parse(e);
            return "number" == typeof a.Pv && 1 === a.Pv ? a : (r = a, PatchManifest_1.PatchManifestJsonNew.Convert(
                r))
        } catch (e) {
            throw e instanceof Error ? LauncherLog_1.LauncherLog.ErrorWithStack(
                    "PatchManifestParser ParseNew config failed!", e, ["err", e.message]) : "string" == typeof e ?
                LauncherLog_1.LauncherLog.Error("PatchManifestParser ParseNew config failed!", ["errInfo", e]) :
                LauncherLog_1.LauncherLog.Error("PatchManifestParser ParseNew config failed!", ["error",
                    "unknown exception"
                ]), e
        }
    }
}
exports.PatchManifestParser = PatchManifestParser;
//# sourceMappingURL=PatchManifestParser.js.map
