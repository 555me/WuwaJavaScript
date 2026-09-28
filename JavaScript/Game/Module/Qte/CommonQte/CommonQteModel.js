"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CommonQteModel = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../Core/Common/Log");
CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById");
ModelBase_1 = require("../../../../Core/Framework/ModelBase");
ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem");
DataTableUtil_1 = require("../../../../Core/Utils/DataTableUtil");
CommonQteCenterDragItem_1 = require("../Item/CommonQteCenterDragItem");
CommonQteCompassRotateItem_1 = require("../Item/CommonQteCompassRotateItem");
CommonQteContinuousClickItem_1 = require("../Item/CommonQteContinuousClickItem");
CommonQteCustomOptionPanel_1 = require("../Item/CommonQteCustomOptionPanel");
CommonQteDragItem_1 = require("../Item/CommonQteDragItem");
CommonQteFocusSingleButton_1 = require("../Item/CommonQteFocusSingleButton");
CommonQteFullScreenPullItem_1 = require("../Item/CommonQteFullScreenPullItem");
CommonQteLongPressItem_1 = require("../Item/CommonQteLongPressItem");
CommonQteRightScreenDragItem_1 = require("../Item/CommonQteRightScreenDragItem");
CommonQteRingMatchTapItem_1 = require("../Item/CommonQteRingMatchTapItem");
CommonQteRingTapItem_1 = require("../Item/CommonQteRingTapItem");
CommonQteSelectOptionPanel_1 = require("../Item/CommonQteSelectOptionPanel");
CommonQteSingleClickItem_1 = require("../Item/CommonQteSingleClickItem");
CommonQteSingleTap37View_1 = require("../Item/CommonQteSingleTap37View");
CommonQteSuisuiSlideItem_1 = require("../Item/CommonQteSuisuiSlideItem");
CommontQteFullScreenLongPress_1 = require("../Item/CommontQteFullScreenLongPress");
CommonQteContinuousClickContext_1 = require("./CommonQteContinuousClickContext");
CommonQteDragContext_1 = require("./CommonQteDragContext");
CommonQteGroupContext_1 = require("./CommonQteGroupContext");
CommonQteLongPressContext_1 = require("./CommonQteLongPressContext");
CommonQteSelectOptionContext_1 = require("./CommonQteSelectOptionContext");
CommonQteSingleClickContext_1 = require("./CommonQteSingleClickContext");
DT_COMMON_QTE_PATH = "/Game/Aki/Data/Qte/DT_CommonQte.DT_CommonQte";
DT_COMMON_QTE_GROUP_PATH = "/Game/Aki/Data/Qte/DT_CommonQteGroup.DT_CommonQteGroup";
UI_EDITOR_PATH = "UIEditor";
UI_RESOURCES_PATH = "UIResources";
class CommonQteModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.hJ = -1;
        this.ZEl = 0;
        this.tlc = void 0;
        this.$ad = void 0;
        this.tIl = void 0;
        this.Dod = void 0;
        this.jXu = void 0;
        this.IsRefreshMode = !1
    }
    OnLeaveLevel()
    {
        return this.ClearPreloadCache();
        this.tIl?.clear();
        this.tlc = void 0, !(this.$ad = void 0)
    }
    CreateQteContext(t; o = void 0; n = void 0; i = 0; m = void 0)
    {
        var r = this.GetCommonQteConfig(t);
        if (r)
        {
            let e = void 0;
            switch (r.BaseConfig.QteType)
            {
                case 0:
                    e = new CommonQteSingleClickContext_1.CommonQteSingleClickContext;
                    break;
                case 1:
                    e = new CommonQteContinuousClickContext_1.CommonQteContinuousClickContext;
                    break;
                case 3:
                    e = new CommonQteLongPressContext_1.CommonQteLongPressContext;
                    break;
                case 2:
                    e = new CommonQteDragContext_1.CommonQteDragContext;
                    break;
                case 4:
                    e = new CommonQteSelectOptionContext_1.CommonQteSelectOptionContext;
                    break;
                default:
                    return
            }
            return e.QteId = t;
            e.Source = i;
            e.HandleId = this.ZEl++;
            e.SetConfig(r);
            e.SuccessCallback = o;
            e.FailCallback = n;
            e.ExtraParams = m, e
        }
    }
    CreateQteGroupContext(t; e = void 0; o = void 0; n = 0; i = void 0)
    {
        var m = this.GetCommonQteGroupConfig(t);
        if (m)
        {
            var r = new CommonQteGroupContext_1.CommonQteGroupContext;
            r.QteGroupId = t;
            r.Source = n;
            r.HandleId = this.ZEl++;
            r.SetGroupConfig(m);
            r.SuccessCallback = e;
            r.FailCallback = o;
            r.ExtraParams = i;
            for (let e = 0; e < m.CommonQteIdSet.Num(); e++)
            {
                var s = m.CommonQteIdSet.Get(e);
                a = this.CreateQteContext(s, void 0, r.OnContextFail, n, i);
                a && (a.QteGroupId = t; a.GroupHandleId = r.HandleId; a.GroupContext = r; a.SetGroupConfig(m), r.AddContext(s, a; s === m.MainQteId))
            }
            return r
        }
    }
    SetCurrentCommonQte(e)
    {
        this.hJ = e.HandleId;
        this.tIl || (this.tIl = new Map);
        this.tIl.set(e.HandleId, e)
    }
    GetCommonQteConfig(e)
    {
        var t = this.jXu?.get(e);
        if (t) return t;
        if (!this.tlc)
        {
            t = ResourceSystem_1.ResourceSystem.GetLoadedAsset(DT_COMMON_QTE_PATH, UE.DataTable);
            if (!t?.IsValid()) return void(Log_1.Log.CheckError() && Log_1.Log.Error("CommonQte", 68, "通用QTE配置加载失败", ["Path", DT_COMMON_QTE_PATH]));
            this.tlc = t
        }
        t = DataTableUtil_1.DataTableUtil.GetDataTableRow(this.tlc, e.toString());
        return t ? (this.jXu || (this.jXu = new Map); this.jXu.set(e, t)) : Log_1.Log.CheckError() && Log_1.Log.Error("CommonQte", 68, "找不到通用QTE配置", ["QteId", e]), t
    }
    GetCommonQteGroupConfig(e)
    {
        if (!this.$ad)
        {
            var t = ResourceSystem_1.ResourceSystem.Load(DT_COMMON_QTE_GROUP_PATH, UE.DataTable);
            if (!t?.IsValid()) return void(Log_1.Log.CheckError() && Log_1.Log.Error("CommonQte", 68, "通用QTE配置加载失败", ["Path", DT_COMMON_QTE_GROUP_PATH]));
            this.$ad = t
        }
        t = DataTableUtil_1.DataTableUtil.GetDataTableRow(this.$ad, e.toString());
        return t || Log_1.Log.CheckError() && Log_1.Log.Error("CommonQte", 68, "找不到通用QTE组配置", ["QteGroupId", e]), t
    }
    GetCommonQteViewName(e)
    {
        e = this.GetCommonQteConfig(e);
        if (e)
            if (0 === e.BaseConfig.QteType)
            {
                var t = e.BaseConfig.SingleClickConfig;
                if (0 === t.ViewType) return "CommonQteView";
                if (3 === t.ViewType) return "CommonQteNoIconView"
            }
        else if (1 === e.BaseConfig.QteType)
        {
            t = e.BaseConfig.ContinuousClickConfig;
            if (0 === t.ViewType || 2 === t.ViewType) return "CommonQteContinuousClickView"
        }
        else if (3 === e.BaseConfig.QteType)
        {
            t = e.BaseConfig.LongPressConfig;
            if (0 === t.ViewType) return "CommonQteLongPressView";
            if (3 === t.ViewType) return "CommonQteNoIconLongPressView"
        }
        else if (2 === e.BaseConfig.QteType)
            if (1 === e.BaseConfig.DragConfig.ViewType) return "AnchorGameplayView"
    }
    GetCommonQteItemName(e)
    {
        e = this.GetCommonQteConfig(e);
        if (e)
            if (0 === e.BaseConfig.QteType)
            {
                if (1 === e.BaseConfig.SingleClickConfig.ViewType) return "UiItem_QteBtnSingleTap";
                if (2 === e.BaseConfig.SingleClickConfig.ViewType) return "UiItem_FocusSingleButton";
                if (4 === e.BaseConfig.SingleClickConfig.ViewType) return "UiItem_QteBtnRingTab";
                if (5 === e.BaseConfig.SingleClickConfig.ViewType) return "UiItem_QteBtnRingMatch"
            }
        else
        {
            if (1 === e.BaseConfig.QteType) return "UiItem_QteBtnTapRapidly";
            if (3 === e.BaseConfig.QteType)
            {
                if (1 === e.BaseConfig.LongPressConfig.ViewType) return "UiItem_QteBtnLongPress";
                if (2 === e.BaseConfig.LongPressConfig.ViewType) return "UiItem_FullScreenLongPress";
                if (4 === e.BaseConfig.LongPressConfig.ViewType) return "UiItem_QteBtnSingleTap37"
            }
            else if (2 === e.BaseConfig.QteType)
            {
                if (0 === e.BaseConfig.DragConfig.ViewType) return "UiItem_QteDrag";
                if (2 === e.BaseConfig.DragConfig.ViewType) return "UiItem_PullUp";
                if (3 === e.BaseConfig.DragConfig.ViewType) return "UiItem_PullDown";
                if (4 === e.BaseConfig.DragConfig.ViewType) return "UiItem_CompassRotate";
                if (5 === e.BaseConfig.DragConfig.ViewType) return "UiItem_RightScreenDragItem";
                if (6 === e.BaseConfig.DragConfig.ViewType) return "UiItem_PlotQteSuisui";
                if (7 === e.BaseConfig.DragConfig.ViewType) return "UiItem_PlotQteSuisuiRight";
                if (8 === e.BaseConfig.DragConfig.ViewType) return "UiItem_PlotQteSuisuiDown";
                if (9 === e.BaseConfig.DragConfig.ViewType) return "UiItem_PlotQteDragItem"
            }
            else if (4 === e.BaseConfig.QteType)
            {
                if (0 === e.BaseConfig.SelectOptionConfig.ViewType) return "UiView_PlotInteraction";
                if (1 === e.BaseConfig.SelectOptionConfig.ViewType) return "UiItem_QteObjectPos"
            }
        }
    }
    CreateCommonQteItem(e)
    {
        switch (e)
        {
            case "UiItem_QteBtnSingleTap":
                return new CommonQteSingleClickItem_1.CommonQteSingleClickItem;
            case "UiItem_QteBtnTapRapidly":
                return new CommonQteContinuousClickItem_1.CommonQteContinuousClickItem;
            case "UiItem_QteDrag":
                return new CommonQteDragItem_1.CommonQteDragItem;
            case "UiItem_QteBtnLongPress":
                return new CommonQteLongPressItem_1.CommonQteLongPressItem;
            case "UiView_PlotInteraction":
                return new CommonQteSelectOptionPanel_1.CommonQteSelectOptionPanel;
            case "UiItem_QteObjectPos":
                return new CommonQteCustomOptionPanel_1.CommonQteCustomOptionPanel;
            case "UiItem_PullUp":
            case "UiItem_PullDown":
            case "UiItem_PlotQteSuisuiRight":
            case "UiItem_PlotQteSuisuiDown":
                return new CommonQteFullScreenPullItem_1.CommonQteFullScreenPullItem;
            case "UiItem_FocusSingleButton":
                return new CommonQteFocusSingleButton_1.CommonQteFocusSingleButton;
            case "UiItem_QteBtnRingTab":
                return new CommonQteRingTapItem_1.CommonQteRingTapItem;
            case "UiItem_QteBtnRingMatch":
                return new CommonQteRingMatchTapItem_1.CommonQteRingMatchTapItem;
            case "UiItem_CompassRotate":
                return new CommonQteCompassRotateItem_1.CommonQteCompassRotateItem;
            case "UiItem_FullScreenLongPress":
                return new CommontQteFullScreenLongPress_1.CommonQteFullScreenLongPress;
            case "UiItem_QteBtnSingleTap37":
                return new CommonQteSingleTap37View_1.CommonQteSingleTap37View;
            case "UiItem_RightScreenDragItem":
                return new CommonQteRightScreenDragItem_1.CommonQteRightScreenDragItem;
            case "UiItem_PlotQteSuisui":
                return new CommonQteSuisuiSlideItem_1.CommonQteSuisuiSlideItem;
            case "UiItem_PlotQteDragItem":
                return new CommonQteCenterDragItem_1.CommonQteCenterDragItem
        }
    }
    GetQteHandleId()
    {
        return this.hJ
    }
    ClearQteHandleId(e)
    {
        e = e ?? this.hJ;
        e = this.tIl?.get(e)?.QteId;
        e && (this.jXu?.delete(e); this.Dod?.delete(e));
        this.hJ = -1
    }
    GetQteContext(e)
    {
        return this.tIl?.get(e)
    }
    GetQteResource(e; t = !1)
    {
        if (!t) return this.Dod?.get(e);
        void 0 === this.Dod && (this.Dod = new Map);
        let o = this.Dod.get(e);
        return o || (o = {}; this.Dod.set(e, o)), o
    }
    LoadQteResource(e)
    {
        var t, o;
        return this.Dod?.has(e) ? [] : (t = [], (o = this.GetQteIconPath(e)) && t.push(this.xod(e, o)), (o = this.GetQteScreenEffectPath(e, 1)) && t.push(this.Uod(e, o)), (o = this.GetQteScreenEffectPath(e, 2)) && t.push(this.Bod(e, o)), (o = this.GetQteCameraShakePath(e)) && t.push(this.kod(e, o)), (o = this.GetQteGamepadShakePath(e)) && t.push(this.KCg(e, o)), (o = this.GetQteScaleCurvePath(e)) && t.push(this.s3d(e, o)), t)
    }
    GetQteIconPath(t)
    {
        t = this.GetCommonQteConfig(t);
        if (t)
        {
            let e = void 0;
            return 0 === t.BaseConfig.QteType ? e = t.BaseConfig.SingleClickConfig.UIConfig.Icon.ToAssetPathName() : 1 === t.BaseConfig.QteType ? e = CommonParamById_1.configCommonParamById.GetStringConfig("ContinuousClickQTEIcon") : 3 === t.BaseConfig.QteType && (e = t.BaseConfig.LongPressConfig.UIConfig.Icon.ToAssetPathName()), e && "None" !== e ? e = e.includes(UI_EDITOR_PATH) ? e.replace(UI_EDITOR_PATH, UI_RESOURCES_PATH) : e : void 0
        }
    }
    GetQteScreenEffectPath(e, t)
    {
        e = this.GetCommonQteConfig(e);
        return e && (t = (1 === t ? e.ExtraConfig.ScreenEffectType1 : e.ExtraConfig.ScreenEffectType2).ToAssetPathName()) && "None" !== t ? t : void 0
    }
    GetQteCameraShakePath(e)
    {
        var e = this.GetCommonQteConfig(e);
        return (e = e && e.ExtraConfig.CameraShake.ToAssetPathName()) && "None" !== e ? e : void 0
    }
    GetQteGamepadShakePath(e)
    {
        var e = this.GetCommonQteConfig(e);
        return (e = e && e.ExtraConfig.GamepadShake.ToAssetPathName()) && "None" !== e ? e : void 0
    }
    GetQteScaleCurvePath(e)
    {
        var e = this.GetCommonQteConfig(e);
        return (e = e && e.ExtraConfig.UiScaleCurve.ToAssetPathName()) && "None" !== e ? e : void 0
    }
    async xod(o, n)
    {
        const i = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadAsync(n, UE.LGUITexturePackerSpriteData; e =>
        {
            var t;
            e ? ((t = this.GetQteResource(o, !0)) && (t.Icon = e); i.SetResult(!0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("CommonQte", 68, "QTE加载图标失败", ["iconPath", n]); i.SetResult(!1))
        }, 100), i.Promise
    }
    async Uod(o, n)
    {
        const i = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadAsync(n, UE.EffectScreenPlayData_C; e =>
        {
            var t;
            e ? ((t = this.GetQteResource(o, !0)) && (t.ScreenEffect1 = e); i.SetResult(!0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("CommonQte", 68, "QTE屏幕特效加载失败", ["path", n]); i.SetResult(!1))
        }, 100), i.Promise
    }
    async Bod(o, n)
    {
        const i = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadTypeAsync("EffectModelPostProcess_C", () =>
        {
            ResourceSystem_1.ResourceSystem.LoadAsync(n, UE.EffectModelPostProcess_C; e =>
            {
                var t;
                e ? ((t = this.GetQteResource(o, !0)) && (t.ScreenEffect2 = e); i.SetResult(!0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("CommonQte", 68, "QTE屏幕特效加载失败", ["path", n]); i.SetResult(!1))
            }, 100)
        }), i.Promise
    }
    async kod(o, n)
    {
        const i = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadAsync(n, UE.Class; e =>
        {
            var t;
            e ? ((t = this.GetQteResource(o, !0)) && (t.CameraShake = e); i.SetResult(!0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("CommonQte", 68, "QTE震屏效果加载失败", ["path", n]); i.SetResult(!1))
        }, 100), i.Promise
    }
    async KCg(o, n)
    {
        const i = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadAsync(n, UE.KuroForceFeedbackEffect; e =>
        {
            var t;
            e ? ((t = this.GetQteResource(o, !0)) && (t.GamepadShake = e); i.SetResult(!0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("CommonQte", 19, "QTE手柄震动效果加载失败", ["path", n]); i.SetResult(!1))
        }, 100), i.Promise
    }
    async s3d(o, n)
    {
        const i = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadAsync(n, UE.CurveFloat; e =>
        {
            var t;
            e ? ((t = this.GetQteResource(o, !0)) && (t.ScaleCurve = e); i.SetResult(!0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("CommonQte", 68, "QTE缩放曲线加载失败", ["path", n]); i.SetResult(!1))
        }, 100), i.Promise
    }
    ClearPreloadCache(e)
    {
        void 0 !== e ? (this.jXu?.delete(e); this.Dod?.delete(e)) : (this.jXu?.clear(); this.Dod?.clear())
    }
}
exports.CommonQteModel = CommonQteModel;
//# sourceMappingURL=CommonQteModel.js.map
