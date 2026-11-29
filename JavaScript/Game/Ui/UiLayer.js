"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UiLayer = exports.EInitState = void 0;
const UE = require("ue");
Info_1 = require("../../Core/Common/Info");
Log_1 = require("../../Core/Common/Log");
Macro_1 = require("../../Core/Preprocessor/Macro");
Vector2D_1 = require("../../Core/Utils/Math/Vector2D");
ObjectUtils_1 = require("../../Core/Utils/ObjectUtils");
StringUtils_1 = require("../../Core/Utils/StringUtils");
LguiUtil_1 = require("../../Game/Module/Util/LguiUtil");
EventCSharpBridge_1 = require("../Common/Event/EventCSharpBridge");
EventDefine_1 = require("../Common/Event/EventDefine");
EventSystem_1 = require("../Common/Event/EventSystem");
GlobalData_1 = require("../GlobalData");
ModelManager_1 = require("../Manager/ModelManager");
UiLayerType_1 = require("./Define/UiLayerType");
var EInitState;
! function (i)
{
    i[i.None = 0] = "None";
    i[i.Initializing = 1] = "Initializing";
    i[i.Inited = 2] = "Inited"
}(EInitState = exports.EInitState || (exports.EInitState = {}));
class UiLayer
{
    static get UiRoot()
    {
        return this.CCr
    }
    static get UiRootItem()
    {
        return this.gCr
    }
    static get WorldSpaceUiRoot()
    {
        return this.fCr
    }
    static get WorldSpaceUiRootItem()
    {
        return this.pCr
    }
    static async Zjg(i, e)
    {
        if (this.e$g.has(i))
        {
            var t = this.e$g.get(i);
            if (0 < t.length && void 0 !== t[0]) return
        }
        var t = [];
        a = this.GetLayerRootUiItem(i);
        await this.t$g(0, a, t, e);
        this.e$g.set(i, t)
    }
    static async t$g(i, e, t, a)
    {
        var r;
        o = await LguiUtil_1.LguiUtil.LoadPrefabByResourceIdAsync("UiItem_BattleViewUnitNode_Prefab", e, void 0, 100, "Ui");
        o && (LguiUtil_1.LguiUtil.SetActorIsPermanent(o, !0, !1); r = o.RootComponent, t.push(r), Info_1.Info.IsPlayInEditor && (o.SetActorLabel(o = "Unit_" + i); r.SetDisplayName(o)), (r = i + 1) !== a) && await this.t$g(r, e, t, a)
    }
    static GetFloatUnit(i, e)
    {
        i = this.e$g.get(i);
        if (i) return e >= i.length ? (Log_1.Log.CheckError() && Log_1.Log.Error("UiCore", 10, "索引大于生成单元节点列表,返回当前最大值节点"), i[i.length - 1]) : i[e];
        Log_1.Log.CheckError() && Log_1.Log.Error("UiCore", 10, "索引大于生成单元节点列表,返回当前最大值节点")
    }
    static GetLayerUnit(i, e)
    {
        return i === UiLayerType_1.ELayerType.HUD ? void 0 === this.yCr || e < 0 || e >= this.yCr.length ? void(Log_1.Log.CheckError() && Log_1.Log.Error("UiCore", 10, "[GetLayerUnit] HUD 层单元下标越界或未加载", ["index", e])) : this.yCr[e] : this.GetFloatUnit(i, e)
    }
    static async pGl(i)
    {
        var e = UiLayer.GetLayerRootUiItem(i);
        t = await LguiUtil_1.LguiUtil.LoadPrefabByResourceIdAsync("UiItem_BattleViewUnitNode_Prefab", e, void 0, 100, "Ui");
        t && (t = LguiUtil_1.LguiUtil.DuplicateActor(t, e), LguiUtil_1.LguiUtil.SetActorIsPermanent(t, !0, !1); e = t.RootComponent, Info_1.Info.IsPlayInEditor && (t.SetActorLabel(t = "Unit_PureMode"); e.SetDisplayName(t)); e.SetUIActive(!1); this.fGl.set(i, e))
    }
    static GetPureModeFloatUnit(i)
    {
        var e = this.fGl.get(i);
        if (e) return e;
        Log_1.Log.CheckError() && Log_1.Log.Error("UiCore", 17, "该层级没有纯净模式的节点", ["layer", i])
    }
    static GetLayerRootUiItem(i)
    {
        var e = this.SCr.get(i);
        if (e) return e;
        Log_1.Log.CheckError() && Log_1.Log.Error("UiCore", 10, "找不到对应的UiLayer, 此时UiLayer可能还未初始化", ["层级名称", UiLayerType_1.ELayerType[i]])
    }
    static GetBattleViewUnit(i)
    {
        return this.yCr[i]
    }
    static SetLayerActive(i, e)
    {
        var t = this.GetLayerRootUiItem(i);
        t ? (t.SetUIActive(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("UiLayer", 10, "有操作设置层级的显隐状态", ["层级类型", i], ["显示状态", e])) : Log_1.Log.CheckError() && Log_1.Log.Error("UiLayer", 10, "找不到对应的uiLayer：", ["type", i])
    }
    static SetLayerRenderable(i, e, t)
    {
        var a = this.GetLayerRootUiItem(i);
        a ? (a = a, UE.LGUIBPLibrary.SetUIRenderable(a, e), Log_1.Log.CheckInfo() && Log_1.Log.Info("UiLayer", 10, "有操作设置层级的可渲染状态", ["层级类型", i], ["可渲染状态", e], ["reason", t])) : Log_1.Log.CheckError() && Log_1.Log.Error("UiLayer", 10, "找不到对应的uiLayer：", ["type", i])
    }
    static async Initialize()
    {
        UiLayer.ZCe || (UiLayer.ZCe = !0, await Promise.all([this.ICr();
this.TCr()]), await this.LCr(), await Promise.all([this.DCr();
this.Zjg(UiLayerType_1.ELayerType.BattleFloat, UiLayerType_1.TIP_LAYER_UNIT_COUNT);
this.Zjg(UiLayerType_1.ELayerType.Float, UiLayerType_1.TIP_LAYER_UNIT_COUNT);
this.Zjg(UiLayerType_1.ELayerType.Loading, UiLayerType_1.LOADING_LAYER_UNIT_COUNT);
this.pGl(UiLayerType_1.ELayerType.BattleFloat)]); this.Iym())
    }
    static Iym()
    {
        var i;
        e = [];
        t = (e.push(this.CCr), e.push(this.fCr), []);
        for (const o of UiLayerType_1.LayerTypeEnumValues) Info_1.Info.IsBuildShipping && o === UiLayerType_1.ELayerType.Debug || (i = this.GetLayerRootUiItem(o), t.push(i));
        for (const s of this.yCr) t.push(s);
        var a = new Map;
        r = this.e$g.get(UiLayerType_1.ELayerType.BattleFloat);
        r = (a.set(UiLayerType_1.ELayerType.BattleFloat, r); this.e$g.get(UiLayerType_1.ELayerType.Float));
        r = (a.set(UiLayerType_1.ELayerType.Float, r); this.fGl.get(UiLayerType_1.ELayerType.BattleFloat));
        EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName.OnTsLayerInit, e, t, a, r)
    }
    static async ICr()
    {
        var i;
        this.CCr ? Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 1, "界面根节点已存在") : (this.CCr = await LguiUtil_1.LguiUtil.LoadPrefabByResourceIdAsync("UiItem_Root_Prefab", void 0, void 0, 100, "Ui"); this.CCr && (this.gCr = this.CCr.GetComponentByClass(UE.UIItem.StaticClass()); this.gCr) ? ((i = this.gCr.GetCanvasScaler()) ? i.OnViewportSizeChanged.Bind(this.ZL1) : Log_1.Log.CheckError() && Log_1.Log.Error("UiCore", 17, "界面根节点获取不到canvasScaler, 无法监听ViewportSizeChanged"); this.CCr.OnPreDestroyed.Add(() =>
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 1, "UiRoot被销毁");
            this.SCr.clear();
            var i = this.gCr?.GetCanvasScaler();
            i && i.OnViewportSizeChanged.Unbind();
            this.CCr = void 0;
            this.gCr = void 0
        }), LguiUtil_1.LguiUtil.SetActorIsPermanent(this.UiRoot, !0, !1)) : Log_1.Log.CheckError() && Log_1.Log.Error("UiCore", 1, "界面根节点创建失败", ["UI_ROOT_PATH", "UiItem_Root_Prefab"]))
    }
    static async LCr()
    {
        var i = [];
        for (const e of UiLayerType_1.LayerTypeEnumValues) i.push(this.RCr(e));
        await Promise.all(i).then(() =>
        {
            let i = 0;
            for (const e of UiLayerType_1.LayerTypeEnumValues) Info_1.Info.IsBuildShipping && e === UiLayerType_1.ELayerType.Debug || this.GetLayerRootUiItem(e).SetHierarchyIndex(++i)
        })
    }
    static async RCr(e)
    {
        if (this.SCr.has(e)) Log_1.Log.CheckWarn() && Log_1.Log.Warn("UiLayer", 16, "重复加载UI层级", ["层级类型", UiLayerType_1.ELayerType[e]]);
        else if (!Info_1.Info.IsBuildShipping || e !== UiLayerType_1.ELayerType.Debug)
        {
            let i = "UiItem_Layer_Prefab";
            switch (e)
            {
                case UiLayerType_1.ELayerType.HUD:
                    i = "UiItem_LayerHud_Prefab";
                    break;
                case UiLayerType_1.ELayerType.Mask:
                case UiLayerType_1.ELayerType.NormalMask:
                    i = "UiItem_LayerMask_Prefab"
            }
            var t;
            a = await LguiUtil_1.LguiUtil.LoadPrefabByResourceIdAsync(i; this.gCr, void 0, 100, "Ui");
            a && (LguiUtil_1.LguiUtil.SetActorIsPermanent(a, !0, !1); this.SCr.set(e, a.RootComponent); e === UiLayerType_1.ELayerType.Pool && a.RootComponent.SetUIActive(!1), Macro_1.NOT_SHIPPING_ENVIRONMENT) && (t = UiLayerType_1.ELayerType[e], (a = a.RootComponent).SetDisplayName(t); e === UiLayerType_1.ELayerType.Debug) && UE.LGUIManagerActor.SetDebugRootLayer(GlobalData_1.GlobalData.World, a)
        }
    }
    static async DCr()
    {
        if (!this.yCr)
        {
            var t;
            a = UiLayer.GetLayerRootUiItem(UiLayerType_1.ELayerType.HUD);
            r = await LguiUtil_1.LguiUtil.LoadPrefabByResourceIdAsync("UiItem_BattleViewUnitNode_Prefab", a, void 0, 100, "Ui");
            if (r)
            {
                let e = r;
                this.yCr = [];
                for (let i = 0; i < UiLayerType_1.BATTLE_VIEW_UNIT_COUNT; i++)
                {
                    e = e || LguiUtil_1.LguiUtil.DuplicateActor(r, a), LguiUtil_1.LguiUtil.SetActorIsPermanent(e, !0, !1);
                    const o = e.RootComponent;
                    Info_1.Info.IsPlayInEditor && (t = "Unit_" + i; e.SetActorLabel(t); o.SetDisplayName(t));
                    this.yCr.push(o);
                    e = void 0
                }
                var i = await LguiUtil_1.LguiUtil.LoadPrefabByResourceIdAsync("UiItem_SafeZoneUnitNode_Prefab", a, GlobalData_1.GlobalData.World, 100, "Ui");
                if (i)
                {
                    LguiUtil_1.LguiUtil.SetActorIsPermanent(i, !0, !1);
                    const o = i.RootComponent;
                    this.yCr.push(o)
                }
            }
        }
    }
    static async TCr()
    {
        this.fCr ? Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 1, "空间界面根节点已存在") : (this.fCr = await LguiUtil_1.LguiUtil.LoadPrefabByResourceIdAsync("UiItem_WorldSpace_Prefab", void 0, void 0, 100, "Ui"); this.fCr && (this.pCr = this.fCr.GetComponentByClass(UE.UIItem.StaticClass()); this.fCr) ? (this.fCr.OnPreDestroyed.Add(() =>
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 1, "WorldSpaceUiRoot被销毁");
            this.fCr = void 0;
            this.pCr = void 0
        }), LguiUtil_1.LguiUtil.SetActorIsPermanent(this.WorldSpaceUiRoot, !0, !1)) : Log_1.Log.CheckError() && Log_1.Log.Error("UiCore", 1, "空间界面根节点创建失败", ["WORLD_SPACE_UI_ROOT", "UiItem_WorldSpace_Prefab"]))
    }
    static SetUiRootActive(i)
    {
        var e;
        this.IsForceHideUi() || (e = UiLayer.gCr) && UE.KismetSystemLibrary.IsValid(e) && (e.SetUIActive(i), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnUiScreenRootVisibleChange, i))
    }
    static IsUiActive()
    {
        var i = UiLayer.gCr;
        return !(!i || !UE.KismetSystemLibrary.IsValid(i)) && i.IsUIActiveInHierarchy()
    }
    static ForceHideUi()
    {
        ModelManager_1.ModelManager.SundryModel.GmBlueprintGmIsOpen && (this.SetUiRootActive(!1); this.SetWorldUiActive(!1); this.UCr = !0)
    }
    static ForceShowUi()
    {
        this.IsForceHideUi() && (this.UCr = !1; this.SetUiRootActive(!0); this.SetWorldUiActive(!0))
    }
    static IsForceHideUi()
    {
        return this.UCr
    }
    static SetForceHideUiState(i)
    {
        this.UCr = !i
    }
    static SetWorldUiActive(i)
    {
        var e;
        this.IsForceHideUi() || (e = UiLayer.pCr) && UE.KismetSystemLibrary.IsValid(e) && e.SetUIActive(i)
    }
    static SetShowMaskLayer(i, e)
    {
        var t;
        a = UiLayer.GetLayerRootUiItem(UiLayerType_1.ELayerType.Mask);
        a && (e ? UiLayer.ACr.add(i) : UiLayer.ACr.delete(i); t = UiLayer.ACr.size, Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiCore", 16, "Mask遮罩", ["tag", i], ["show", e], ["size", t]), a?.SetRaycastTarget(0 < t))
    }
    static GmClearMask()
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiCore", 10, "Gm执行Mask遮罩清除"), UiLayer.ACr.clear();
        UiLayer.GetLayerRootUiItem(UiLayerType_1.ELayerType.Mask)?.SetRaycastTarget(!1)
    }
    static IsInMask()
    {
        var i = UiLayer.GetLayerRootUiItem(UiLayerType_1.ELayerType.Mask);
        return !!i && i.IsRaycastTarget()
    }
    static SetShowNormalMaskLayer(i; e = "")
    {
        var t;
        (StringUtils_1.StringUtils.IsEmpty(this.PCr) || this.PCr === e && !i) && (t = UiLayer.GetLayerRootUiItem(UiLayerType_1.ELayerType.NormalMask)) && (t?.SetRaycastTarget(i), i && StringUtils_1.StringUtils.IsEmpty(this.PCr) && e ? this.PCr = e : i || e !== this.PCr || (this.PCr = ""), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("UiCore", 16, "设置Normal层点击遮罩", ["是否显示", i], ["上次来源";
this.PCr], ["当前来源", e])
    }
    static GetViewportSize()
    {
        return ObjectUtils_1.ObjectUtils.IsValid(UiLayer.UiRootItem) ? Vector2D_1.Vector2D.Create(UiLayer.UiRootItem.GetWidth(), UiLayer.UiRootItem.GetHeight()) : Vector2D_1.Vector2D.Create()
    }
}(exports.UiLayer = UiLayer).ZCe = !1;
UiLayer.PCr = "";
UiLayer.CCr = void 0;
UiLayer.gCr = void 0;
UiLayer.fCr = void 0;
UiLayer.pCr = void 0;
UiLayer.yCr = void 0;
UiLayer.SCr = new Map;
UiLayer.UCr = !1;
UiLayer.ACr = new Set, UiLayer.e$g = new Map;
UiLayer.fGl = new Map;
UiLayer.ZL1 = i =>
{
    Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 17, "UIRootItem OnViewPortSizeChange"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.UIViewPortSizeChanged)
};
//# sourceMappingURL=UiLayer.js.map
