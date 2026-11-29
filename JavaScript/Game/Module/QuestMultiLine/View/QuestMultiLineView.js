"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QuestMultiLineView = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
Macro_1 = require("../../../../Core/Preprocessor/Macro");
IAction_1 = require("../../../../UniverseEditor/Interface/IAction");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase");
PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem");
HelpController_1 = require("../../Help/HelpController");
LguiUtil_1 = require("../../Util/LguiUtil");
QuestMultiLineController_1 = require("../QuestMultiLineController");
QuestMultiLineDefine_1 = require("../QuestMultiLineDefine");
QuestMultiLineUtils_1 = require("../QuestMultiLineUtils");
QuestMultiLineMapPanel_1 = require("./Items/QuestMultiLineMapPanel");
QuestMultiLineSelectPanel_1 = require("./Items/QuestMultiLineSelectPanel");
QuestMultiLineTimeLinePanel_1 = require("./Items/QuestMultiLineTimeLinePanel");
QuestMultiLineTipsPanel_1 = require("./Items/QuestMultiLineTipsPanel");
QuestMultiLineAnimationSequencer_1 = require("./QuestMultiLineAnimationSequencer");
EARLY_PREPARE_TIME_POINT_ID = 2;
class QuestMultiLineView extends UiTickViewBase_1.UiTickViewBase
{
    constructor()
    {
        super(...arguments);
        this.OpenParam = void 0;
        this.Rwp = void 0;
        this.Lwp = 0;
        this.bwp = !1;
        this.YVm = void 0;
        this.wwp = void 0;
        this.mof = void 0;
        this.WXl = void 0;
        this.oZ0 = void 0;
        this.nZ0 = Promise.resolve();
        this.sZ0 = Promise.resolve();
        this.aZ0 = void 0;
        this.i3y = !1;
        this.r3y = void 0;
        this.dpt = () =>
        {
            this.oZ0?.IsPlaying || HelpController_1.HelpController.OpenHelpById(QuestMultiLineDefine_1.HELP_ID)
        };
        this.AMo = () =>
        {
            this.oZ0?.Stop();
            this.YVm?.StopComponentMoveAlongPath();
            this.CloseMe()
        };
        this.Pwp = i =>
        {
            this.oZ0?.IsPlaying || i.Id !== this.Lwp && (this.bwp = !1; this.Lwp = i.Id; this.fZu())
        };
        this.Awp = (i, t) =>
        {
            var e = this.Uwp().BranchPageData.BranchData;
            s = e.find(i => i.BranchId === t);
            s && this.YVm && (e = t === e[0].BranchId; this.PlaySequenceAsync(e ? "Select_L" : "Select_R"); this.nZ0 = this.hZ0(s.Components, [...s.FightingAreas]))
        };
        this.xwp = async (i, t) =>
        {
            this.mof?.SetUiActive(!1), await this.nZ0, await this.Mhv();
            let e = void 0;
            var s;
            this.YVm && (s = this.lZ0(t)) && (await this.YVm.PanMapToCenterOnComponentAsync(s, !1); e = this.YVm.ApplyZoomPivotOnComponent(s));
            try
            {
                await this.PlaySequenceAsync("Camera_In")
            }
            finally
            {
                e?.()
            }
            await ControllerHolder_1.ControllerHolder.LevelLoadingController.WaitOpenLoading(0, 3, void 0, 0, IAction_1.EFadeInScreenShowType.Black, !0, !0), await QuestMultiLineController_1.QuestMultiLineController.SendSelectBranchRequest(i, t);
            this.CloseMe()
        };
        this.Bwp = i =>
        {
            this.Rwp = i;
            this.oZ0?.IsPlaying || this.Og()
        };
        this.Obp = i =>
        {
            var t;
            this.oZ0?.IsPlaying || (t = this.Uwp()) && QuestMultiLineUtils_1.QuestMultiLineUtils.IsBranchSelectTimePoint(t) || this.kwp(i)
        };
        this.DV0 = () =>
        {
            this.YVm?.ClearAllComponentSelection()
        };
        this.Ehv = () => this.YVm?.TryClickComponentAtMousePosition() ?? !1
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIText], [7, UE.UIText]]
    }
    async OnBeforeStartAsync()
    {
        this.Rwp = this.OpenParam.TimePoints;
        this.Lwp = this.OpenParam.ShowTimePointId;
        this.bwp = !1 !== this.OpenParam.PlayTimePointComponentAnim;
        this.sZ0 = new Promise(i =>
        {
            this.aZ0 = i
        });
        var i = [];
        this.wwp = new QuestMultiLineTimeLinePanel_1.QuestMultiLineTimeLinePanel, i.push(this.wwp.CreateByActorAsync(this.GetItem(2).GetOwner()));
        this.YVm = new QuestMultiLineMapPanel_1.QuestMultiLineMapPanel, i.push(this.YVm.CreateThenShowByActorAsync(this.GetItem(0).GetOwner()));
        this.WXl = new QuestMultiLineTipsPanel_1.QuestMultiLineTipsPanel, i.push(this.WXl.CreateByActorAsync(this.GetItem(4).GetOwner()));
        this.mof = new QuestMultiLineSelectPanel_1.QuestMultiLineSelectPanel, i.push(this.mof.CreateByActorAsync(this.GetItem(3).GetOwner())), await Promise.all(i);
        this.i3y = this.qwp()?.Id === EARLY_PREPARE_TIME_POINT_ID;
        this.i3y && await this.o3y()
    }
    async o3y()
    {
        var i = this.qwp();
        i && (this.r3y = i, QuestMultiLineUtils_1.QuestMultiLineUtils.IsBranchSelectTimePoint(i) ? this.Gwp(i) : await this.n3y(i); this.wwp.SelectTimePoint(i), ModelManager_1.ModelManager.QuestMultiLineModel.ClearTimePointRedDot(i.Id), QuestMultiLineUtils_1.QuestMultiLineUtils.IsBranchSelectTimePoint(i) || this.wwp.ScrollTimePointToViewportCenter(i); this.mof.SetClickFunction(this.Awp); this.mof.SetEnsureFunction((i, t) =>
        {
            this.xwp(i, t)
        }); this.oh0(i, !1))
    }
    async n3y(i)
    {
        this.wwp?.SetUiActive(!0);
        this.mof?.SetUiActive(!1), await this.Hwp(this.Rwp ?? []);
        var t = i.UnlockComponents ?? [];
        await this.YVm.RefreshComponents(t);
        this.YVm.SetComponentFunction(this.Obp);
        this.bwp ? (this.oZ0 || (this.oZ0 = new QuestMultiLineAnimationSequencer_1.QuestMultiLineAnimationSequencer), await this.YVm.DrawComponentMovePath(t); this.YVm.HideAllForSequencer(); this.YVm.SetComponentsClickable(!1); this.wwp.SetUiActive(!1)) : (this.Vwp(new Map); this.YVm.RefreshFullScreenNiagara(!!i.ScreenEffect, i.ScreenEffect))
    }
    s3y()
    {
        var i;
        t = this.r3y;
        this.r3y = void 0, t && !QuestMultiLineUtils_1.QuestMultiLineUtils.IsBranchSelectTimePoint(t) && (this.bwp ? this.a3y(t) : (this.PlaySequenceAsync("TimeLine_In"); this.YVm.PlayAllComponentsAppearStart(); i = t?.FightingAreaMap ?? new Map; this.Vwp(i); this.uZ0(i) && this.PlayFightLightAsync(); i = t.Title; t = t.Desc, i && t && this.PlaySequenceAsync("Tips_In")))
    }
    async a3y(i)
    {
        if (this.YVm && this.wwp && this.oZ0)
        {
            var t = this.YVm;
            try
            {
                await this.oZ0.PlayAsync(i,
                {
                    MapPanel: t,
                    TimeLinePanel: this.wwp,
                    View: this
                })
            }
            finally
            {
                t.RefreshComponentsClickable()
            }
        }
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.QuestMultiLineTimePointChange; this.Bwp)
    }
    OnRemoveEventListener()
    {
        this.oZ0?.Stop();
        this.aZ0?.();
        this.aZ0 = void 0, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.QuestMultiLineTimePointChange; this.Bwp)
    }
    OnAfterPlayStartSequence()
    {
        super.OnAfterPlayStartSequence();
        this.aZ0?.();
        this.aZ0 = void 0;
        this.i3y && this.s3y()
    }
    OnStart()
    {
        var i = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(1));
        i.SetCloseCallBack(this.AMo);
        i.SetHelpCallBack(this.dpt), i.CreateHomeBtn("QuestMultiLineView", void 0, !0);
        this.wwp?.SetTimePointFunction(this.Pwp);
        this.WXl?.SetUiActive(!1);
        this.WXl?.SetHideCallback(this.DV0);
        this.WXl?.SetHideSelfBtnInterceptor(this.Ehv);
        this.i3y || this.Og()
    }
    OnAfterShow()
    {
        this.YVm?.MapShow()
    }
    OnBeforeHide()
    {
        this.YVm?.MapHide()
    }
    OnTick(i)
    {
        this.YVm?.OnTick(i)
    }
    async Og()
    {
        var i = this.qwp();
        i && (QuestMultiLineUtils_1.QuestMultiLineUtils.IsBranchSelectTimePoint(i) ? this.Gwp(i) : await this.Owp(i); this.wwp.SelectTimePoint(i), ModelManager_1.ModelManager.QuestMultiLineModel.ClearTimePointRedDot(i.Id), QuestMultiLineUtils_1.QuestMultiLineUtils.IsBranchSelectTimePoint(i) || this.wwp.ScrollTimePointToViewportCenter(i); this.mof.SetClickFunction(this.Awp); this.mof.SetEnsureFunction((i, t) =>
        {
            this.xwp(i, t)
        }); this.oh0(i))
    }
    qwp()
    {
        var i = this.Uwp();
        return i || (Log_1.Log.CheckError() && Log_1.Log.Error("QuestMultiLine", 108, "没有解锁的时间点"); this.Rwp?.[0])
    }
    Gwp(i)
    {
        this.wwp?.SetUiActive(!1);
        this.mof?.SetUiActive(!0);
        this.Fwp(i);
        this.Nwp([]);
        this.Vwp(new Map);
        this.YVm.RefreshFullScreenNiagara(!1, i.ScreenEffect)
    }
    async Owp(i)
    {
        var t;
        this.wwp?.SetUiActive(!0);
        this.mof?.SetUiActive(!1);
        this.PlaySequenceAsync("TimeLine_In"), await this.Hwp(this.Rwp ?? []);
        this.bwp ? this._Z0(i) : (await this.YVm.RefreshComponents(i.UnlockComponents ?? []); this.YVm.SetComponentFunction(this.Obp); this.YVm.PlayAllComponentsAppearStart(); t = i.FightingAreaMap ?? new Map; this.Vwp(t); this.uZ0(t) && this.PlayFightLightAsync(); this.YVm.RefreshFullScreenNiagara(!!i.ScreenEffect, i.ScreenEffect))
    }
    async _Z0(i)
    {
        if (this.YVm && this.wwp)
        {
            var t = this.YVm;
            e = this.wwp;
            s = (this.oZ0 || (this.oZ0 = new QuestMultiLineAnimationSequencer_1.QuestMultiLineAnimationSequencer), i.UnlockComponents ?? []);
            if (await t.RefreshComponents(s), await t.DrawComponentMovePath(s), t.HideAllForSequencer(); t.SetComponentFunction(this.Obp); t.SetComponentsClickable(!1); e.SetUiActive(!1), await this.sZ0; this.oZ0) try
            {
                await this.oZ0.PlayAsync(i,
                {
                    MapPanel: t,
                    TimeLinePanel: e,
                    View: this
                })
            }
            finally
            {
                t.RefreshComponentsClickable()
            }
        }
    }
    oh0(i; t = !0)
    {
        var e;
        s = this.GetItem(5);
        s && (!QuestMultiLineUtils_1.QuestMultiLineUtils.IsBranchSelectTimePoint(i) && (e = i.Title; i = i.Desc, e) && i ? (s.SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), i), t && this.PlaySequenceAsync("Tips_In")) : s.SetUIActive(!1))
    }
    async hZ0(i, t)
    {
        var e, s;
        this.YVm && this.wwp && (e = this.YVm; s = this.wwp; this.oZ0 || (this.oZ0 = new QuestMultiLineAnimationSequencer_1.QuestMultiLineAnimationSequencer); this.oZ0.Stop(), await e.RefreshComponents(i); e.SetComponentsClickable(!1), await e.DrawComponentMovePath(i), e.HideAllForSequencer(); e.SetComponentFunction(this.Obp), await this.oZ0.PlayBranchSelectAsync(i, t,
        {
            MapPanel: e,
            TimeLinePanel: s,
            View: this
        }))
    }
    async fZu()
    {
        var i = this.Uwp();
        t = i?.UnlockComponents ?? [];
        t = (await this.YVm.RefreshComponents(t); this.YVm.SetComponentFunction(this.Obp); this.YVm.PlayAllComponentsAppearStart(), i?.FightingAreaMap ?? new Map);
        this.Vwp(t);
        this.uZ0(t) && this.PlayFightLightAsync();
        this.YVm.RefreshFullScreenNiagara(!!i.ScreenEffect, i.ScreenEffect), i && this.oh0(i)
    }
    async Hwp(i)
    {
        await this.wwp?.RefreshTimeLine(i)
    }
    Nwp(i)
    {
        this.YVm.RefreshComponents(i);
        this.YVm.SetComponentFunction(this.Obp)
    }
    Vwp(i)
    {
        this.YVm.RefreshFightArea(i)
    }
    uZ0(i)
    {
        for (const t of i.values())
            if (t) return !0;
        return !1
    }
    kwp(i)
    {
        this.WXl?.RefreshTips(i);
        this.WXl?.ShowAndPlayStartAsync()
    }
    Fwp(i)
    {
        this.mof.RefreshPanel(i)
    }
    Uwp()
    {
        var i = this.Rwp?.find(i => i.Id === this.Lwp);
        if (i) return i;
        for (let i = this.Rwp.length - 1; 0 <= i; i--)
        {
            var t = this.Rwp[i];
            if (t && t.IsUnLock) return this.Lwp = t.Id, t
        }
    }
    lZ0(t)
    {
        var i = (this.Uwp()?.BranchPageData?.BranchData)?.find(i => i.BranchId === t);
        if (i) return i.Components.find(i => 1 === i.Type)
    }
    async PlayFightLightAsync()
    {
        await this.PlaySequenceAsync("Fight_Light")
    }
    async Mhv()
    {
        await this.PlaySequenceAsync("UI_Out")
    }
    DebugDrawPath(i)
    {
        Macro_1.NOT_SHIPPING_ENVIRONMENT && this.YVm && this.YVm.DrawDebugPath(i)
    }
    DebugPlayBranchConfirmAnim(i)
    {
        Macro_1.NOT_SHIPPING_ENVIRONMENT && this.Ksv(i)
    }
    async Ksv(t)
    {
        if (this.YVm)
        {
            await this.Mhv();
            let i = void 0;
            void 0 !== t && (t = this.lZ0(t)) && (await this.YVm.PanMapToCenterOnComponentAsync(t, !1); i = this.YVm.ApplyZoomPivotOnComponent(t));
            try
            {
                await this.PlaySequenceAsync("Camera_In")
            }
            finally
            {
                i?.()
            }
        }
    }
    GetGuideUiItemAndUiItemForShowEx(i)
    {
        var t;
        if (0 !== i.length) return "TimePoint" === i[0] ? i.length < 2 ? void(Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 96, "QuestMultiLineView TimePoint 引导参数缺失")) : (t = Number(i[1]), !Number.isFinite(t) || t <= 0 ? void(Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 96, "QuestMultiLineView TimePoint 引导参数非法", ["param", i[1]])) : (t = this.wwp?.GetGuideTimePointUiItem(t - 1)) ? [t, t] : void 0) : "Component" === i[0] ? i.length < 2 ? void(Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 96, "QuestMultiLineView Component 引导参数缺失")) : (t = Number(i[1]), !Number.isFinite(t) || t <= 0 ? void(Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 96, "QuestMultiLineView Component 引导参数非法", ["param", i[1]])) : (t = this.YVm?.GetGuideComponentUiItem(t)) ? [t, t] : void 0) : void(Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 96, "QuestMultiLineView 引导 ExtraParam 类型未知", ["key", i[0]]));
        Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 96, "QuestMultiLineView 引导 ExtraParam 不能为空")
    }
}
exports.QuestMultiLineView = QuestMultiLineView;
//# sourceMappingURL=QuestMultiLineView.js.map
