"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.OHPresetResourceConsumer = void 0;
const UE = require("ue"),
    HotPatchLogReport_1 = require("../../HotPatchLogReport"),
    LauncherLog_1 = require("../../Util/LauncherLog"),
    LauncherSerialize_1 = require("../../Util/LauncherSerialize");
class OHPresetResourceConsumer {
    constructor() {
        this.pQ0 = "/data/storage/el2/base/haps/entry/cache/asset_acceleration/", this.vQ0 =
            "/data/storage/el2/base/files/com.huawei.hms.gameservice.nearby.transfer/receive/UE4Game/Client/Client/Saved/Resources/"
    }
    IsSysMgEnabled() {
        return 0 < this.pQ0.length && UE.BlueprintPathsLibrary.DirectoryExists(this.pQ0)
    }
    IsNearbyEnabled() {
        return 0 < this.vQ0.length && UE.BlueprintPathsLibrary.DirectoryExists(this.vQ0)
    }
    async ConsumeAfterManifest(e, o) {
        if (LauncherLog_1.LauncherLog.Info("OH preset resource consumer."), this.IsNearbyEnabled() || this
            .IsSysMgEnabled()) {
            var i = this.yQ0(),
                n = i.size;
            if (0 === n) LauncherLog_1.LauncherLog.Info("OH have no update files, not need preset resources."), this
                .Cleanup();
            else {
                LauncherLog_1.LauncherLog.Info("OH begin processing preset resources."), await o?.ShowInfo(!0,
                    void 0);
                const d = new Map;
                e.ForEachExpectedTargetFile((e, t, r, s) => {
                    !t || d.has(e) || d.set(e, {
                        Hash: t,
                        DestPath: s,
                        Size: r
                    })
                });
                var c, h, u = this.SQ0(e);
                const g = new Set;
                let t = 0,
                    r = 0,
                    s = 0,
                    a = 0n;
                for ([c, h] of i) {
                    var l, _, p = +r / n,
                        L = (await o?.UpdateProgress(!0, p, "HotFix_OH_CheckPresetResFiles", "" + r, "" + n), r++, d
                            .get(c) ?? u.get(c)),
                        v = L && UE.BlueprintPathsLibrary.FileExists(L.DestPath);
                    let e = !1;
                    for (const H of h) L && (!v && !e && (l = UE.KuroLauncherLibrary.GetFileSize(H)) === L.Size &&
                        UE.KuroLauncherLibrary.CheckFileSha1(H, L.Hash) ? (0 < (_ = 0 <= (_ = L.DestPath
                                .lastIndexOf("/")) ? L.DestPath.substring(0, _ + 1) : "")
                            .length && UE.KuroLauncherLibrary.MakeDirectory(_), UE.KuroLauncherLibrary.MoveFile(
                                L.DestPath, H) ? (LauncherLog_1.LauncherLog.Info("move oh preset file.", [
                                "file", H
                            ], ["dest", L.DestPath]), e = !0, t++, a += 0n <= l ? l : 0n, u.has(c) && g.add(
                                L.DestPath)) : (this.MQ0(H), LauncherLog_1.LauncherLog.Warn(
                                "OH preset move failed", ["src", H], ["dst", L.DestPath]), s++)) : (this.MQ0(H),
                            s++))
                }
                await o?.UpdateProgress(!0, 1, "HotFix_OH_CheckPresetResFiles", "" + n, "" + n), 0 < g.size && (i =
                    e.RemoveExtraRequireFiles(e => g.has(e)), LauncherLog_1.LauncherLog.Info(
                        "OH preset video skip", ["removed", i])), this.EQ0(t, s, a)
            }
        } else LauncherLog_1.LauncherLog.Info("OH no preset resources.")
    }
    MQ0(e) {
        UE.BlueprintPathsLibrary.FileExists(e) && UE.KuroLauncherLibrary.DeleteFile(e)
    }
    Cleanup() {
        LauncherLog_1.LauncherLog.Info("OH clean up preset resources."), UE.KuroLauncherLibrary.DeleteDirectory(this
            .pQ0), UE.KuroLauncherLibrary.DeleteDirectory(this.vQ0)
    }
    EQ0(e, t, r) {
        var s = new HotPatchLogReport_1.HotPatchLog,
            a = (s.s_step_id = "oh_preset_consume", s.i_download_state = String(e), {
                success: !0,
                info: {
                    moved: e,
                    missed: t,
                    totalMoved: r
                }
            });
        s.s_step_result = LauncherSerialize_1.LauncherJson.Stringify(a), HotPatchLogReport_1.HotPatchLogReport
            .Report(s), LauncherLog_1.LauncherLog.Info("OH preset consume done", ["moved", e], ["missed", t], [
                "totalMoved", r.toString()
            ])
    }
    IQ0(e, r) {
        var s = UE.KuroStaticLibrary.GetFilesRecursive(e, "*", !0, !1);
        if (s && 0 < s.Num()) {
            var a = e.endsWith("/") ? e : e + "/",
                o = s.Num();
            for (let t = 0; t < o; t++) {
                var i = s.Get(t)
                    .replace(/\\/g, "/"),
                    n = i.lastIndexOf("/"),
                    n = i.startsWith(a) ? i.substring(n + 1) : i;
                let e = r.get(n);
                e || (e = new Set, r.set(n, e)), e.add(i)
            }
        }
    }
    yQ0() {
        var e = new Map;
        return this.IQ0(this.pQ0, e), this.IQ0(this.vQ0, e), e
    }
    SQ0(e) {
        const a = new Map;
        return e.ForEachExpectedExtraTargetFile((e, t, r, s) => {
            a.set(e, {
                Hash: t,
                DestPath: s,
                Size: r
            })
        }), a
    }
}
exports.OHPresetResourceConsumer = OHPresetResourceConsumer;
//# sourceMappingURL=OHPresetResourceConsumer.js.map
