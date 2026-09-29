"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RemoteInfo = exports.RemoteVersionConfig = exports.ResVersion = exports.RemoteConfig = exports.VersionItem = void 0;
const Platform_1 = require("./Platform/Platform");
LauncherDeviceTierLib_1 = require("./Util/LauncherDeviceTierLib");
class VersionItem
{
    constructor(t)
    {
        this.Name = "";
        this.Version = "";
        this.IndexSha1 = void 0;
        this.Name = t.Name;
        this.Version = t.Version;
        this.IndexSha1 = new Map, Object.entries(t.IndexSha1).forEach(t =>
        {
            var e = t[0];
            t = t[1];
            this.IndexSha1.set(e, t)
        })
    }
}
exports.VersionItem = VersionItem;
class RemoteConfig
{
    constructor(t)
    {
        this.PackageVersion = "";
        this.LauncherPackageVersion = "";
        this.LauncherVersion = "";
        this.ResourceVersion = "";
        this.ChangeList = "";
        this.UpdateTime = 0;
        this.LauncherIndexSha1 = void 0;
        this.ResourceIndexSha1 = void 0;
        this.Versions = void 0;
        this.PackageVersion = t.PackageVersion;
        this.LauncherPackageVersion = t.LauncherPackageVersion ?? "";
        this.LauncherVersion = t.LauncherVersion;
        this.ResourceVersion = t.ResourceVersion;
        this.UpdateTime = t.UpdateTime;
        this.ChangeList = t.ChangeList;
        this.LauncherIndexSha1 = new Map, Object.entries(t.LauncherIndexSha1).forEach(t =>
        {
            var e = t[0];
            t = t[1];
            this.LauncherIndexSha1.set(e, t)
        });
        this.ResourceIndexSha1 = new Map, Object.entries(t.ResourceIndexSha1).forEach(t =>
        {
            var e = t[0];
            t = t[1];
            this.ResourceIndexSha1.set(e, t)
        });
        this.Versions = new Array;
        for (const e of t.Versions) this.Versions.push(new VersionItem(e))
    }
}
exports.RemoteConfig = RemoteConfig;
class ResVersion
{
    constructor()
    {
        this.Name = "";
        this.Version = "";
        this.IndexSha1 = ""
    }
}
exports.ResVersion = ResVersion;
class RemoteVersionConfig
{
    constructor(t)
    {
        this.PackageVersion = "";
        this.LauncherPackageVersion = "";
        this.ChangeList = "";
        this.UpdateTime = 0;
        this.ResVersions = void 0;
        this.PackageVersion = t.PackageVersion;
        this.LauncherPackageVersion = t.LauncherPackageVersion ?? "";
        this.UpdateTime = t.UpdateTime;
        this.ChangeList = t.ChangeList;
        this.ResVersions = new Map, t.ResVersions && Object.entries(t.ResVersions).forEach(t =>
        {
            var e = t[0];
            this.ResVersions.set(e, new VersionItem(t[1]))
        })
    }
}
exports.RemoteVersionConfig = RemoteVersionConfig;
class RemoteInfo
{
    static get NewConfig()
    {
        return RemoteInfo.Xgc
    }
    static set NewConfig(t)
    {
        RemoteInfo.Xgc = t
    }
    static IsResourceQualityTierEnabled()
    {
        return !!this.EnableResourceQualityTier && (Platform_1.Platform.IsWindowsOnlyPlatform() || Platform_1.Platform.IsIOSPlatform() || Platform_1.Platform.IsAndroidPlatform())
    }
}(exports.RemoteInfo = RemoteInfo).Xgc = void 0;
RemoteInfo.Config = void 0;
RemoteInfo.PreVerConfig = void 0;
RemoteInfo.EnableResourceQualityTier = !0;
RemoteInfo.NewTierConfig = new Map;
RemoteInfo.ActiveTier = LauncherDeviceTierLib_1.ETier.None;
//# sourceMappingURL=RemoteConfig.js.map
