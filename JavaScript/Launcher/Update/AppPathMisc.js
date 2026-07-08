"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AppPathMisc = void 0;
const cpp_1 = require("cpp");
puerts_1 = require("puerts");
UE = require("ue");
Platform_1 = require("../Platform/Platform");
class AppPathMisc
{
    constructor()
    {
        this.sIr = "";
        this.rwi = "";
        this.aIr = ""
    }
    GetPatchSaveDir()
    {
        return this.sIr || (this.sIr = UE.KuroLauncherLibrary.GameSavedDir() + "Resources/");
        this.sIr
    }
    GetPlatform()
    {
        return this.rwi || (this.rwi = cpp_1.KuroApplication.IniPlatformNameIncludeEditor());
        this.rwi
    }
    GetInternalUseType()
    {
        return this.aIr || (this.aIr = UE.KuroLauncherLibrary.GetAppInternalUseType());
        this.aIr
    }
    GetManifestRoute(t, e, r)
    {
        return `${t}/${this.GetPlatform()}/${e}/${r}.txt`
    }
    GetResFileRoute(t, e, r)
    {
        return `${t}/${this.GetPlatform()}/${e}/` + r
    }
    GetManifestPath(t, e, r)
    {
        return "" + this.GetPatchSaveDir() + t + `/ResManifest/${r}_${e}.txt`
    }
    GetResFilePath(t, e, r, s)
    {
        return "" + this.GetResFileDir(t, e, r) + s
    }
    GetResFileDir(t, e, r)
    {
        t = "" + this.GetPatchSaveDir() + t + `/${r}/${e}/`;
        return Platform_1.Platform.IsPs5Platform() ? t.toLowerCase() : t
    }
    GetMountManifestPath(t, e)
    {
        return "" + this.GetPatchSaveDir() + t + "/Mount/" + e
    }
    GetDiffFilePath(t, e, r, s)
    {
        return "" + this.GetPatchSaveDir() + t + `/Diff/${r}/${e}/` + s
    }
    GetTotalAndFreeSpace(t)
    {
        var e = (0, puerts_1.$ref)(0n);
        return [UE.KuroLauncherLibrary.GetTotalAndFreeSpace(t, e), (0, puerts_1.$unref)(e)]
    }
}
exports.AppPathMisc = AppPathMisc;
//# sourceMappingURL=AppPathMisc.js.map
