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
        return BattleViewDynamicUIController.Mry.length = 0, BattleViewDynamicUIController.ClearAllDynamicUI(), !(BattleViewDynamicUIController.Ery = void 0)
    }
    static OnLeaveLevel()
    {
        return BattleViewDynamicUIController.Mry.length = 0, BattleViewDynamicUIController.ClearAllDynamicUI(), !(BattleViewDynamicUIController.Ery = void 0)
    }
    static RegisterBattleView(e)
    {
        BattleViewDynamicUIController.Ery = e, BattleViewDynamicUIController.Iry()
    }
    static UnregisterBattleView(e)
    {
        BattleViewDynamicUIController.Ery === e && (BattleViewDynamicUIController.Mry.length = 0, BattleViewDynamicUIController.ClearAllDynamicUI(); BattleViewDynamicUIController.Ery = void 0)
    }
    static TryCreateDynamicUI(t)
    {
        const i = BattleViewDynamicUIDefine_1.BattleViewDynamicUIConfigMap.get(t);
        if (i)
            if (i.resourceId)
            {
                var e = BattleViewDynamicUIController.Ery;
                if (!e || e.IsDestroyOrDestroying) BattleViewDynamicUIController.Mry.includes(t) || BattleViewDynamicUIController.Mry.push(t);
                else if (BattleViewDynamicUIController.Try.has(t)) Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 18, "[BattleViewDynamicUI] 该 uiType 已存在或正在加载中，忽略重复创建请求", ["uiType", t]);
                else
                {
                    e = e.GetDynamicUIRootItem(i.childType);
                    if (e?.IsValid())
                    {
                        BattleViewDynamicUIController.Try.set(t,
                        {
                            instance: void 0,
                            isLoading: !0
                        });
                        const l = new i.uiClass;
                        l.CreateThenShowByResourceIdAsync(i.resourceId, e).then(() =>
                        {
                            BattleViewDynamicUIController.Rry(t, l)
                        }).catch(e =>
                        {
                            e instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Battle", 18, "[BattleViewDynamicUI] 资源加载失败", e, ["uiType", t], ["resourceId", i.resourceId], ["error", e.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 18, "[BattleViewDynamicUI] 资源加载异常", ["uiType", t], ["error", e]), BattleViewDynamicUIController.Try.delete(t)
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
        var t = BattleViewDynamicUIController.Try.get(e);
        t ? (BattleViewDynamicUIController.Try.delete(e), BattleViewDynamicUIController.wry(t)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 18, "[BattleViewDynamicUI] TryDestroyDynamicUI：未找到对应实例，可能已销毁或从未创建", ["uiType", e])
    }
    static ClearAllDynamicUI()
    {
        if (0 !== BattleViewDynamicUIController.Try.size)
        {
            BattleViewDynamicUIController.Lry = !0;
            for (const e of BattleViewDynamicUIController.Try.values()) BattleViewDynamicUIController.wry(e);
            BattleViewDynamicUIController.Try.clear();
            BattleViewDynamicUIController.Lry = !1
        }
    }
    static Rry(e, t)
    {
        !BattleViewDynamicUIController.Lry && BattleViewDynamicUIController.Try.has(e) ? t.IsDestroyOrDestroying ? BattleViewDynamicUIController.Try.delete(e) : BattleViewDynamicUIController.Try.set(e,
        {
            instance: t,
            isLoading: !1
        }) : t.IsDestroyOrDestroying || t.Destroy()
    }
    static Iry()
    {
        if (0 !== BattleViewDynamicUIController.Mry.length)
        {
            var e = BattleViewDynamicUIController.Mry.slice();
            BattleViewDynamicUIController.Mry.length = 0;
            for (const t of e) BattleViewDynamicUIController.TryCreateDynamicUI(t)
        }
    }
    static wry(e)
    {
        e.isLoading || !e.instance || (e = e.instance).IsDestroyOrDestroying || e.Destroy()
    }
}(exports.BattleViewDynamicUIController = BattleViewDynamicUIController).Ery = void 0;
BattleViewDynamicUIController.Try = new Map;
BattleViewDynamicUIController.Lry = !1;
BattleViewDynamicUIController.Mry = [];
//# sourceMappingURL=BattleViewDynamicUIController.js.map
