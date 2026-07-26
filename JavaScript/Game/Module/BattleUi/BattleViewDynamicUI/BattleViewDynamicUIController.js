"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BattleViewDynamicUIController = void 0;
const Log_1 = require("../../../../Core/Common/Log");
UiControllerBase_1 = require("../../../Ui/Base/UiControllerBase");
BattleViewDynamicUIDefine_1 = require("./BattleViewDynamicUIDefine");
class BattleViewDynamicUIController extends UiControllerBase_1.UiControllerBase
{
    static OnInit()
    {
        return !0
    }
    static OnClear()
    {
        return BattleViewDynamicUIController.E8v.length = 0, BattleViewDynamicUIController.ClearAllDynamicUI(), !(BattleViewDynamicUIController.I8v = void 0)
    }
    static OnLeaveLevel()
    {
        return BattleViewDynamicUIController.E8v.length = 0, BattleViewDynamicUIController.ClearAllDynamicUI(), !(BattleViewDynamicUIController.I8v = void 0)
    }
    static RegisterBattleView(e)
    {
        BattleViewDynamicUIController.I8v = e, BattleViewDynamicUIController.T8v()
    }
    static UnregisterBattleView(e)
    {
        BattleViewDynamicUIController.I8v === e && (BattleViewDynamicUIController.E8v.length = 0, BattleViewDynamicUIController.ClearAllDynamicUI(); BattleViewDynamicUIController.I8v = void 0)
    }
    static TryCreateDynamicUI(t)
    {
        const i = BattleViewDynamicUIDefine_1.BattleViewDynamicUIConfigMap.get(t);
        if (i)
            if (i.resourceId)
            {
                var e = BattleViewDynamicUIController.I8v;
                if (!e || e.IsDestroyOrDestroying) BattleViewDynamicUIController.E8v.includes(t) || BattleViewDynamicUIController.E8v.push(t);
                else if (BattleViewDynamicUIController.R8v.has(t)) Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 18, "[BattleViewDynamicUI] 该 uiType 已存在或正在加载中，忽略重复创建请求", ["uiType", t]);
                else
                {
                    e = e.GetDynamicUIRootItem(i.childType);
                    if (e?.IsValid())
                    {
                        BattleViewDynamicUIController.R8v.set(t,
                        {
                            instance: void 0,
                            isLoading: !0
                        });
                        const l = new i.uiClass;
                        l.CreateThenShowByResourceIdAsync(i.resourceId, e).then(() =>
                        {
                            BattleViewDynamicUIController.L8v(t, l)
                        }).catch(e =>
                        {
                            e instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Battle", 18, "[BattleViewDynamicUI] 资源加载失败", e, ["uiType", t], ["resourceId", i.resourceId], ["error", e.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 18, "[BattleViewDynamicUI] 资源加载异常", ["uiType", t], ["error", e]), BattleViewDynamicUIController.R8v.delete(t)
                        })
                    }
                    else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 18, "[BattleViewDynamicUI] GetDynamicUIRootItem 返回无效节点，请检查配置", ["uiType", t])
                }
            }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 18, "[BattleViewDynamicUI] resourceId 为空", ["uiType", t]);
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 18, "[BattleViewDynamicUI] 未找到对应配置，请在 BattleViewDynamicUIDefine 中注册", ["uiType", t])
    }
    static TryDestroyDynamicUI(e)
    {
        var t = BattleViewDynamicUIController.R8v.get(e);
        t ? (BattleViewDynamicUIController.R8v.delete(e), BattleViewDynamicUIController.w8v(t)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 18, "[BattleViewDynamicUI] TryDestroyDynamicUI：未找到对应实例，可能已销毁或从未创建", ["uiType", e])
    }
    static ClearAllDynamicUI()
    {
        if (0 !== BattleViewDynamicUIController.R8v.size)
        {
            BattleViewDynamicUIController.b8v = !0;
            for (const e of BattleViewDynamicUIController.R8v.values()) BattleViewDynamicUIController.w8v(e);
            BattleViewDynamicUIController.R8v.clear();
            BattleViewDynamicUIController.b8v = !1
        }
    }
    static L8v(e, t)
    {
        !BattleViewDynamicUIController.b8v && BattleViewDynamicUIController.R8v.has(e) ? t.IsDestroyOrDestroying ? BattleViewDynamicUIController.R8v.delete(e) : BattleViewDynamicUIController.R8v.set(e,
        {
            instance: t,
            isLoading: !1
        }) : t.IsDestroyOrDestroying || t.Destroy()
    }
    static T8v()
    {
        if (0 !== BattleViewDynamicUIController.E8v.length)
        {
            var e = BattleViewDynamicUIController.E8v.slice();
            BattleViewDynamicUIController.E8v.length = 0;
            for (const t of e) BattleViewDynamicUIController.TryCreateDynamicUI(t)
        }
    }
    static w8v(e)
    {
        e.isLoading || !e.instance || (e = e.instance).IsDestroyOrDestroying || e.Destroy()
    }
}(exports.BattleViewDynamicUIController = BattleViewDynamicUIController).I8v = void 0;
BattleViewDynamicUIController.R8v = new Map;
BattleViewDynamicUIController.b8v = !1;
BattleViewDynamicUIController.E8v = [];
//# sourceMappingURL=BattleViewDynamicUIController.js.map
