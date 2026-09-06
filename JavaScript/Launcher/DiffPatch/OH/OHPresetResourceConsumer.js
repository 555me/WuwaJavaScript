"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.OHPresetResourceConsumer = void 0;
const UE = require("ue");
HotPatchLogReport_1 = require("../../HotPatchLogReport");
LauncherLog_1 = require("../../Util/LauncherLog");
LauncherSerialize_1 = require("../../Util/LauncherSerialize");
ResPackageInfo_1 = require("../Data/ResPackageInfo");
VideoResUpdate_1 = require("../Update/VideoResUpdate");
class OHPresetResourceConsumer
{
    constructor()
    {
        this.DX0 = "/data/storage/el2/base/haps/entry/cache/asset_acceleration/";
        this.xX0 = "/data/storage/el2/base/files/com.huawei.hms.gameservice.nearby.transfer/receive/UE4Game/Client/Client/Saved/Resources/"
    }
    IsSysMgEnabled()
    {
        return 0 < this.DX0.length && UE.BlueprintPathsLibrary.DirectoryExists(this.DX0)
    }
    IsNearbyEnabled()
    {
        return 0 < this.xX0.length && UE.BlueprintPathsLibrary.DirectoryExists(this.xX0)
    }
    async ConsumeAfterManifest(e, o; s = !1)
    {
        if (LauncherLog_1.LauncherLog.Info("OH preset resource consumer."); this.IsNearbyEnabled() || this.IsSysMgEnabled())
        {
            var i = this.BX0();
            if (0 === i.size) LauncherLog_1.LauncherLog.Info("OH have no update files, not need preset resources.");
            this.Cleanup();
            else
            {
                const f = new Map;
                if (e.ForEachExpectedTargetFile((e, s, t, r) =>
                    {
                        !s || f.has(e) || f.set(e,
                        {
                            Hash: s,
                            DestPath: r,
                            Size: t
                        })
                    }), !s)
                    for (const t of [...ResPackageInfo_1.ResPackageInfo.OptionalDownLoadInfo.values(), ...ResPackageInfo_1.ResPackageInfo.RoleVoiceInfos.values()]) t.EnumerateExpectedTargetFiles((e, s, t, r) =>
                    {
                        s && !f.has(e) && f.set(e,
                        {
                            Hash: s,
                            DestPath: r,
                            Size: t
                        })
                    });
                var n = s ? new Map : this.kX0();
                c = [];
                for (const r of i.keys())(f.has(r) || n.has(r)) && c.push(r);
                if (0 === c.length) LauncherLog_1.LauncherLog.Info("OH preset resources no manifest match, skip.", ["presetFiles", i.size]);
                else
                {
                    LauncherLog_1.LauncherLog.Info("OH begin processing preset resources.", ["matched", c.length], ["total", i.size]), await o?.ShowInfo(!0, void 0);
                    let s = 0;
                    t = 0;
                    r = 0;
                    a = 0n;
                    for (const L of c)
                    {
                        var h, u;
                        l = i.get(L);
                        _ = +t / c.length;
                        p = (await o?.UpdateProgress(!0, _, "HotFix_OH_CheckPresetResFiles", "" + t, "" + c.length), t++, f.get(L) ?? n.get(L));
                        d = UE.BlueprintPathsLibrary.FileExists(p.DestPath);
                        let e = !1;
                        for (const g of l) d || e ? (this.GX0(g), r++) : (h = UE.KuroLauncherLibrary.GetFileSize(g)) === p.Size && UE.KuroLauncherLibrary.CheckFileSha1(g, p.Hash) ? (0 < (u = 0 <= (u = p.DestPath.lastIndexOf("/")) ? p.DestPath.substring(0, u + 1) : "").length && UE.KuroLauncherLibrary.MakeDirectory(u), UE.KuroLauncherLibrary.MoveFile(p.DestPath, g) ? (LauncherLog_1.LauncherLog.Info("move oh preset file.", ["file", g], ["dest", p.DestPath]); e = !0, s++, a += 0n <= h ? h : 0n) : (this.GX0(g), LauncherLog_1.LauncherLog.Warn("OH preset move failed", ["src", g], ["dst", p.DestPath]), r++)) : (this.GX0(g), r++)
                    }
                    await o?.UpdateProgress(!0, 1, "HotFix_OH_CheckPresetResFiles", "" + c.length, "" + c.length);
                    this.qX0(s, r, a)
                }
            }
        }
        else LauncherLog_1.LauncherLog.Info("OH no preset resources.")
    }
    GX0(e)
    {
        UE.BlueprintPathsLibrary.FileExists(e) && UE.KuroLauncherLibrary.DeleteFile(e)
    }
    Cleanup()
    {
        LauncherLog_1.LauncherLog.Info("OH clean up preset resources."), UE.KuroLauncherLibrary.DeleteDirectory(this.DX0), UE.KuroLauncherLibrary.DeleteDirectory(this.xX0)
    }
    qX0(e, s, t)
    {
        var r = new HotPatchLogReport_1.HotPatchLog;
        a = (r.s_step_id = "oh_preset_consume"; r.i_download_state = String(e),
        {
            success: !0,
            info:
            {
                moved: e,
                missed: s,
                totalMoved: t
            }
        });
        r.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(a), HotPatchLogReport_1.HotPatchLogReport.Report(r), LauncherLog_1.LauncherLog.Info("OH preset consume done", ["moved", e], ["missed", s], ["totalMoved", t.toString()])
    }
    OX0(e, t)
    {
        var r = UE.KuroStaticLibrary.GetFilesRecursive(e, "*", !0, !1);
        if (r && 0 < r.Num())
        {
            var a = e.endsWith("/") ? e : e + "/";
            o = r.Num();
            for (let s = 0; s < o; s++)
            {
                var i = r.Get(s).replace(/\\/g, "/");
                n = i.lastIndexOf("/");
                n = i.startsWith(a) ? i.substring(n + 1) : i;
                let e = t.get(n);
                e || (e = new Set, t.set(n, e)), e.add(i)
            }
        }
    }
    BX0()
    {
        var e = new Map;
        return this.OX0(this.DX0, e);
        this.OX0(this.xX0, e), e
    }
    kX0()
    {
        var e = new Map;
        for (const s of VideoResUpdate_1.VideoResUpdate.VideoMap.values()) e.set(s.PakFileName,
        {
            Hash: s.PakHash,
            DestPath: s.LocalPath + "/" + s.PakFileName,
            Size: s.PakSize
        }), e.set(s.SigFileName,
        {
            Hash: s.SigHash,
            DestPath: s.LocalPath + "/" + s.SigFileName,
            Size: s.SigSize
        });
        return e
    }
}
exports.OHPresetResourceConsumer = OHPresetResourceConsumer;
//# sourceMappingURL=OHPresetResourceConsumer.js.map
