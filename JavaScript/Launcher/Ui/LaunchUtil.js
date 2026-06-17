"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LaunchUtil = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
LauncherEnum_1 = require("../Define/LauncherEnum");
LauncherResourceLib_1 = require("../Util/LauncherResourceLib");
class LaunchUtil
{

    static GetDataTableMap(e, r)
    {

        var u = new Map;
        a = (0, puerts_1.$ref)(void 0);
        t = (UE.DataTableFunctionLibrary.GetDataTableRowNames(e, a), (0, puerts_1.$unref)(a));
        c = UE.DataTableFunctionLibrary.GetDataTableColumnAsString(e, new UE.FName(r));
        for (let e = 0; e < t.Num(); e++)
        {

            var n = t.Get(e).toString();
            s = c.Get(e);
            u.set(n, s)
        }
        return u
    }
    static async LoadResourceAsync(e, u, a, t; c = LauncherEnum_1.JS_CALL_LAUNCH_MEMORY_TAG)
    {

        return new Promise(r =>
        {

            LauncherResourceLib_1.LauncherResourceLib.LoadAsync(e, UE.PrefabAsset; e =>
            {

                e = UE.LGUIBPLibrary.LoadPrefabWithAsset(u, e, a);
                t && t(e), r(e)
            }, 0, c)
        })
    }
    static ObjToMap(e)
    {

        var r = new Map;
        for (const a in e)
        {

            var u = Number(a);
            isNaN(u) || r.set(u, e[a])
        }
        return r
    }
}(exports.LaunchUtil = LaunchUtil).UiRootPath = "/Game/Aki/UI/Module/HotFix/Prefab/ScreenSpaceUIRoot.ScreenSpaceUIRoot";
//# sourceMappingURL=LaunchUtil.js.map
