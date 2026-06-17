"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LauncherResourceLib = void 0;
const cpp_1 = require("cpp"),
    UE = require("ue"),
    LauncherEnum_1 = require("../Define/LauncherEnum"),
    LauncherLog_1 = require("./LauncherLog");
class LauncherResourceLib {
    static GetDynamicFName(e) {
        let r = this.BJ.get(e);
        return r || (r = new UE.FName(e), this.BJ.set(e, r)), r
    }
    static Initialize() {
        this.gU || (this.gU = !0, this.Sem = !cpp_1.KuroApplication.IsBuildShipping(), LauncherResourceLib.SQe =
            new Map, LauncherResourceLib.WIr = new UE.KuroResourceManager, LauncherResourceLib.WIr
            .LoadResourceDelegate.Bind(e => {
                LauncherResourceLib.KY(e)
            }))
    }
    static Load(r, L, c = 0, u = LauncherEnum_1.JS_CALL_LAUNCH_MEMORY_TAG) {
        let a = void 0;
        if (LauncherResourceLib.WIr && LauncherResourceLib.WIr.IsValid()) {
            if (LauncherResourceLib.rJ(r)) {
                var n = LauncherResourceLib.Czo++;
                let e = 0;
                if (-1 === (e = LauncherResourceLib.Sem ? (u = LauncherResourceLib.GetDynamicFName(u),
                            LauncherResourceLib.WIr.LoadAsyncWithIdAndTag(r, n, c, u)) : LauncherResourceLib.WIr
                        .LoadAsyncWithId(r, n, c))) LauncherLog_1.LauncherLog.Error(
                    "LauncherResourceLib.Load()传入的handleId重复！", ["handleId", n]);
                else {
                    u = L ? L.StaticClass() : void 0;
                    if (u)
                        if (u.IsValid()) {
                            if (1 === e) return a = LauncherResourceLib.Ed(r, n, u);
                            LauncherResourceLib.WIr.WaitComplete(n, 0) ? a = LauncherResourceLib.Ed(r, n, u) :
                                LauncherLog_1.LauncherLog.Error("LauncherResourceLib.Load()加载资源失败！", ["Path", r])
                        } else LauncherLog_1.LauncherLog.Error("LauncherResourceLib.Load()传入的目标类型无效");
                    else LauncherLog_1.LauncherLog.Error("LauncherResourceLib.Load()传入的目标类型为空")
                }
            }
        } else LauncherLog_1.LauncherLog.Error("LauncherResourceLib尚未初始化，就使用了Load接口！");
        return a
    }
    static LoadAsync(r, L, c, u = 0, a = LauncherEnum_1.JS_CALL_LAUNCH_MEMORY_TAG) {
        let n = -1;
        if (LauncherResourceLib.WIr && LauncherResourceLib.WIr.IsValid()) {
            if (LauncherResourceLib.rJ(r)) {
                const i = (e, r) => {
                    try {
                        c(e, r)
                    } catch (e) {
                        e instanceof Error ? LauncherLog_1.LauncherLog.ErrorWithStack("资源加载回调方法执行异常", e, ["路径",
                            r
                        ], ["错误", e.message]) : LauncherLog_1.LauncherLog.Error("资源加载回调方法执行异常", ["路径", r], [
                            "错误", e
                        ])
                    }
                };
                var o = () => {
                    var e = L ? L.StaticClass() : void 0;
                    e ? e.IsValid() ? (e = LauncherResourceLib.Ed(r, n, e), i(e, r)) : (LauncherLog_1
                        .LauncherLog.Error("LauncherResourceLib.Load()传入的目标类型无效"), i(void 0, r)) : (
                        LauncherLog_1.LauncherLog.Error("LauncherResourceLib.Load()传入的目标类型为空"), i(void 0, r)
                        )
                };
                n = LauncherResourceLib.Czo++;
                let e = 0;
                1 === (e = LauncherResourceLib.Sem ? (a = LauncherResourceLib.GetDynamicFName(a),
                        LauncherResourceLib.WIr.LoadAsyncWithIdAndTag(r, n, u, a)) : LauncherResourceLib.WIr
                    .LoadAsyncWithId(r, n, u)) ? o() : this.SQe.set(n, o)
            }
        } else LauncherLog_1.LauncherLog.Error("LauncherResourceLib尚未初始化，就使用了Load接口！");
        return n
    }
    static Ed(e, r, L) {
        var c = LauncherResourceLib.WIr.GetAsset(r);
        if (LauncherResourceLib.WIr.Release(r), c)
            if (c.IsValid()) {
                if (c.IsA(L)) return c;
                LauncherLog_1.LauncherLog.Error("LauncherResourceLib.Load()加载到的资源与传入类型不匹配", ["path", e], [
                    "assetType", c.GetClass()
                    .GetName()
                ], ["desireType", L.GetName()])
            } else LauncherLog_1.LauncherLog.Error("LauncherResourceLib.Load()加载到的资源无效", ["path", e]);
        else LauncherLog_1.LauncherLog.Error("LauncherResourceLib.Load()加载到的资源为空", ["path", e])
    }
    static rJ(e) {
        return e ? 0 === e.length ? (LauncherLog_1.LauncherLog.Error("路径长度为零", ["路径", e]), !1) : !!e.startsWith(
            "/") || (LauncherLog_1.LauncherLog.Error("传入资源路径不符合规范", ["路径", e]), !1) : (LauncherLog_1.LauncherLog
                .Error("路径为空"), !1)
    }
    static KY(e) {
        var r = LauncherResourceLib.SQe.get(e);
        r && (LauncherResourceLib.SQe.delete(e), r())
    }
}(exports.LauncherResourceLib = LauncherResourceLib)
.Czo = 0, LauncherResourceLib.gU = !1, LauncherResourceLib.Sem = !0, LauncherResourceLib.BJ = new Map;
//# sourceMappingURL=LauncherResourceLib.js.map
