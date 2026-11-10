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
        return BattleViewDynamicUIController.Hoy.length = 0, BattleViewDynamicUIController.ClearAllDynamicUI(), !(BattleViewDynamicUIController.joy = void 0)
    }
    static OnLeaveLevel()
    {
        return BattleViewDynamicUIController.Hoy.length = 0, BattleViewDynamicUIController.ClearAllDynamicUI(), !(BattleViewDynamicUIController.joy = void 0)
    }
    static RegisterBattleView(e)
    {
        BattleViewDynamicUIController.joy = e, BattleViewDynamicUIController.$oy()
    }
    static UnregisterBattleView(e)
    {
        BattleViewDynamicUIController.joy === e && (BattleViewDynamicUIController.Hoy.length = 0, BattleViewDynamicUIController.ClearAllDynamicUI(); BattleViewDynamicUIController.joy = void 0)
    }
    static TryCreateDynamicUI(t)
    {
        const i = BattleViewDynamicUIDefine_1.BattleViewDynamicUIConfigMap.get(t);
        if (i)
            if (i.resourceId)
            {
                var e = BattleViewDynamicUIController.joy;
                if (!e || e.IsDestroyOrDestroying) BattleViewDynamicUIController.Hoy.includes(t) || BattleViewDynamicUIController.Hoy.push(t);
                else if (BattleViewDynamicUIController.Woy.has(t)) Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 18, "[BattleViewDynamicUI] 该 uiType 已存在或正在加载中，忽略重复创建请求", ["uiType", t]);
                else
                {
                    e = e.GetDynamicUIRootItem(i.childType);
                    if (e?.IsValid())
                    {
                        BattleViewDynamicUIController.Woy.set(t,
                        {
                            instance: void 0,
                            isLoading: !0
                        });
                        const l = new i.uiClass;
                        l.CreateThenShowByResourceIdAsync(i.resourceId, e).then(() =>
                        {
                            BattleViewDynamicUIController.Koy(t, l)
                        }).catch(e =>
                        {
                            e instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Battle", 18, "[BattleViewDynamicUI] 资源加载失败", e, ["uiType", t], ["resourceId", i.resourceId], ["error", e.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 18, "[BattleViewDynamicUI] 资源加载异常", ["uiType", t], ["error", e]), BattleViewDynamicUIController.Woy.delete(t)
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
        var t = BattleViewDynamicUIController.Woy.get(e);
        t ? (BattleViewDynamicUIController.Woy.delete(e), BattleViewDynamicUIController.Qoy(t)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 18, "[BattleViewDynamicUI] TryDestroyDynamicUI：未找到对应实例，可能已销毁或从未创建", ["uiType", e])
    }
    static ClearAllDynamicUI()
    {
        if (0 !== BattleViewDynamicUIController.Woy.size)
        {
            BattleViewDynamicUIController.Xoy = !0;
            for (const e of BattleViewDynamicUIController.Woy.values()) BattleViewDynamicUIController.Qoy(e);
            BattleViewDynamicUIController.Woy.clear();
            BattleViewDynamicUIController.Xoy = !1
        }
    }
    static Koy(e, t)
    {
        !BattleViewDynamicUIController.Xoy && BattleViewDynamicUIController.Woy.has(e) ? t.IsDestroyOrDestroying ? BattleViewDynamicUIController.Woy.delete(e) : BattleViewDynamicUIController.Woy.set(e,
        {
            instance: t,
            isLoading: !1
        }) : t.IsDestroyOrDestroying || t.Destroy()
    }
    static $oy()
    {
        if (0 !== BattleViewDynamicUIController.Hoy.length)
        {
            var e = BattleViewDynamicUIController.Hoy.slice();
            BattleViewDynamicUIController.Hoy.length = 0;
            for (const t of e) BattleViewDynamicUIController.TryCreateDynamicUI(t)
        }
    }
    static Qoy(e)
    {
        e.isLoading || !e.instance || (e = e.instance).IsDestroyOrDestroying || e.Destroy()
    }
}(exports.BattleViewDynamicUIController = BattleViewDynamicUIController).joy = void 0;
BattleViewDynamicUIController.Woy = new Map;
BattleViewDynamicUIController.Xoy = !1;
BattleViewDynamicUIController.Hoy = [];
//# sourceMappingURL=BattleViewDynamicUIController.js.map
