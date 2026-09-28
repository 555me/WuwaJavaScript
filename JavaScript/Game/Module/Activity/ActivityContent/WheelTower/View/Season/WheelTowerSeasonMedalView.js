"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WheelTowerSeasonBgItem = exports.WheelTowerSeasonMedalView = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../../../../Core/Common/CustomPromise");
Info_1 = require("../../../../../../../Core/Common/Info");
Log_1 = require("../../../../../../../Core/Common/Log");
TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
GlobalData_1 = require("../../../../../../GlobalData");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiAsyncTask_1 = require("../../../../../../Ui/Base/UiAsyncTask");
UiBlurLogic_1 = require("../../../../../../Ui/Base/UiBlur/UiBlurLogic");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
UiSequencePlayer_1 = require("../../../../../../Ui/Base/UiSequencePlayer");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../../../Ui/Common/PopupCaptionItem");
UiManager_1 = require("../../../../../../Ui/UiManager");
LogReportDefine_1 = require("../../../../../LogReport/LogReportDefine");
ScreenShotManager_1 = require("../../../../../ScreenShot/ScreenShotManager");
GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
WheelTowerSeasonMedalItem_1 = require("./WheelTowerSeasonMedalItem");
WheelTowerStageMedalItem_1 = require("./WheelTowerStageMedalItem");
class WheelTowerSeasonMedalView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.lqe = void 0;
        this.Z_v = void 0;
        this.w0f = void 0;
        this.hjv = void 0;
        this.ljv = [];
        this._jv = [];
        this.UOt = !0;
        this.ujv = new Map;
        this.j_v = () => new WheelTowerSeasonMedalItem_1.WheelTowerSeasonMedalItem;
        this.euv = () => new WheelTowerStageMedalItem_1.WheelTowerStageMedalItem;
        this.AMo = () =>
        {
            this.CloseMe()
        };
        this.tuv = () =>
        {
            UiManager_1.UiManager.OpenView("WheelTowerSeasonOverviewView")
        };
        this.Fwn = () =>
        {
            this.b_c()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UISprite], [3, UE.UIText], [4, UE.UITexture], [5, UE.UIText], [6, UE.UIButtonComponent], [7, UE.UIItem], [8, UE.UIHorizontalLayout], [9, UE.UIItem], [10, UE.UIHorizontalLayout], [11, UE.UIItem], [12, UE.UIButtonComponent], [13, UE.UIItem], [14, UE.UISprite], [15, UE.UIItem]];
        this.BtnBindInfo = [[6;
this.tuv], [12;
this.Fwn]]
    }
    async OnBeforeStartAsync()
    {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(this.GetItem(1).GetOwner());
        this.lqe.SetHelpBtnActive(!1);
        this.lqe.SetCloseCallBack(this.AMo), await this.cjv();
        this.Z_v = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(8); this.j_v);
        this.w0f = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(10); this.euv), await this.djv(), await this.mjv();
        this.gjv();
        this.fjv()
    }
    async cjv()
    {
        var e = (ConfigManager_1.ConfigManager.WheelTowerConfig?.GetSeasonConfig(this.ouv()))?.BossBgPrefab;
        e && (this.hjv = new WheelTowerSeasonBgItem, await this.hjv.CreateThenShowByPathAsync(e; this.GetItem(0)); this.hjv.GetSequencePlayer().PlayOrReplaySequenceByName("SpineStart"))
    }
    OnStart()
    {
        this.zOv()
    }
    async OnPlayingStartSequenceAsync()
    {
        var e = new CustomPromise_1.CustomPromise;
        e = this.hjv?.GetSequencePlayer().PlaySequenceAsync("Start", e);
        t = this.Z_v?.GetLayoutItemList() ?? [];
        i = this.w0f?.GetLayoutItemList() ?? [];
        r = [];
        for (const s of t) r.push(s.PlayProgressTweenAsync());
        for (const o of i) r.push(o.PlayScoreTweenAsync());
        await Promise.all([e, ...r]);
        var a = [];
        for (const n of t) a.push(n.PlayUnlockAsync());
        for (const h of i) a.push(h.PlayUnlockAsync());
        await Promise.all(a);
        this.Mkv();
        this.sbv()
    }
    async OnPlayingCloseSequenceAsync()
    {
        var e = new CustomPromise_1.CustomPromise;
        await this.hjv?.GetSequencePlayer().PlaySequenceAsync("Close", e)
    }
    OnBeforeShow()
    {
        this.UOt ? this.UOt = !1 : (this.ruv(); this.A0f());
        this.iuv();
        this.nbv()
    }
    zOv()
    {
        var e = new LogReportDefine_1.NewTowerEnterMedalEvent;
        e.i_activity_id = ModelManager_1.ModelManager.WheelTowerModel.ActivityData.Id;
        e.i_season_id = this.ouv(), ControllerHolder_1.ControllerHolder.LogReportController.LogReport(e)
    }
    Mkv()
    {
        var e = ModelManager_1.ModelManager.WheelTowerModel;
        t = this.ouv();
        e.MarkSeasonMedalsRead(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, e.ActivityData.Id)
    }
    gjv()
    {
        this.ujv.clear();
        var e = ModelManager_1.ModelManager.WheelTowerModel;
        for (const r of this.ljv)
        {
            var t = e.GetSeasonMedalReadId(r.GroupId);
            0 !== t && this.ujv.set(r.GroupId, t)
        }
        for (const a of this._jv)
        {
            var i = e.GetSeasonMedalReadId(a.GroupId);
            0 !== i && this.ujv.set(a.GroupId, i)
        }
    }
    fjv()
    {
        for (const i of this.Z_v?.GetLayoutItemList() ?? [])
        {
            var e = this.ljv[i.GridIndex];
            e && (e = this.ujv.get(e.GroupId) ?? 0; i.SetPreviewMedalId(e))
        }
        for (const r of this.w0f?.GetLayoutItemList() ?? [])
        {
            var t = this._jv[r.GridIndex];
            t && (t = this.ujv.get(t.GroupId) ?? 0; r.SetPreviewMedalId(t))
        }
    }
    sbv()
    {
        this.OpenParam?.AutoShare && this.b_c()
    }
    nbv()
    {
        var e = this.OpenParam?.HideAllSeasonBtn ?? !1;
        this.GetButton(6)?.RootUIComp.SetUIActive(!e)
    }
    iuv()
    {
        var e, t, i;
        r = this.ouv();
        0 !== r && (e = ConfigManager_1.ConfigManager.WheelTowerConfig?.GetSeasonConfig(r)) && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), e.Name); this.SetTextureByPath(e.VersionIconMain; this.GetTexture(4)); this.GetSprite(14)?.SetUIActive(this.$_v()); t = ModelManager_1.ModelManager.WheelTowerModel.ActivityData.GetCurrentSeasonId(), (i = this.GetText(5))?.SetUIActive(r <= t), r < t ? LguiUtil_1.LguiUtil.SetLocalTextNew(i, "NewTower_HistorySeason", e.StartVersionId, e.EndVersionId) : r === t && LguiUtil_1.LguiUtil.SetLocalTextNew(i, "WheelTower_SeasonReward_EndVersion", e.EndVersionId))
    }
    ruv()
    {
        0 !== this.ljv.length && this.Z_v?.RefreshWithoutDataSync()
    }
    async djv()
    {
        var e = ModelManager_1.ModelManager.WheelTowerModel;
        t = this.ouv();
        const i = e.GetSeasonMedalGroupList(t, 0);
        this.GetItem(7)?.SetUIActive(0 < i.length), 0 !== i.length && (e = i.map((e, t) => (
        {
            GroupId: e.GroupId,
            IsLast: t === i.length - 1
        })), await this.Z_v?.RefreshByDataAsync(e); this.ljv = e)
    }
    A0f()
    {
        0 !== this._jv.length && this.w0f?.RefreshWithoutDataSync()
    }
    async mjv()
    {
        var e = ModelManager_1.ModelManager.WheelTowerModel;
        t = this.ouv();
        const i = e.GetSeasonMedalGroupList(t, 1);
        e = i.map((e, t) => (
        {
            GroupId: e.GroupId,
            IsLast: t === i.length - 1
        }));
        await this.w0f?.RefreshByDataAsync(e);
        this._jv = e
    }
    ouv()
    {
        return this.OpenParam?.SeasonId ?? ModelManager_1.ModelManager.WheelTowerModel.ActivityData.GetCurrentSeasonId()
    }
    $_v()
    {
        return this.ouv() === ModelManager_1.ModelManager.WheelTowerModel.ActivityData.GetCurrentSeasonId()
    }
    b_c()
    {
        this.JOv();
        var e = new UiAsyncTask_1.UiAsyncTask("OpenShareView", async () =>
        {
            await this.L_c()
        });
        this.RunAsyncTask(e)
    }
    JOv()
    {
        var e = this.ouv();
        t = ModelManager_1.ModelManager.WheelTowerModel;
        i = t.GetSeasonMedalGroupList(e, 0);
        t = t.GetSeasonMedalGroupList(e, 1);
        i = [...i, ...t].map(e => 0 !== e.CurrentMedalId ? e.CurrentMedalId : e.NextMedalId);
        t = new LogReportDefine_1.NewTowerMedalShareEvent;
        t.i_season_id = e;
        t.s_item_id = i.toString(), ControllerHolder_1.ControllerHolder.LogReportController.LogReport(t)
    }
    async L_c()
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPreparePhotoScreenShot, !1);
        try
        {
            await this.c2a();
            var e = this.GetButton(12);
            t = this.GetButton(6);
            i = this.GetItem(15);
            r = !this.OpenParam?.HideAllSeasonBtn;
            a = (e.RootUIComp.SetUIActive(!1), t.RootUIComp.SetUIActive(!1); this.lqe?.SetCloseBtnShowState(!1); this.lqe?.SetHomeBtnShowState(!1), i?.SetUIActive(!1), await this.QTM());
            s = {
                ScreenShot: !1,
                IsHiddenBattleView: !1,
                HandBookPhotoData: void 0,
                BabelTowerSettlementViewData: void 0,
                PrepareFullScreenShot: !0,
                GachaData: void 0,
                FragmentMemory: void 0,
                RoleSkinData: void 0,
                ExternalTexture: a,
                ShareId: 10
            };
            await UiManager_1.UiManager.OpenViewAsync("PhotoSaveView", s), e.RootUIComp.SetUIActive(!0), t.RootUIComp.SetUIActive(r);
            this.lqe?.SetCloseBtnShowState(!0);
            this.lqe?.SetHomeBtnShowState(!0), i?.SetUIActive(!0)
        }
        catch (e)
        {
            e instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("UiCore", 44, "打开分享界面异常", e, ["error", e.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("UiCore", 44, "打开分享界面异常", ["error", e])
        }
        finally
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPreparePhotoScreenShot, !0)
        }
    }
    async c2a()
    {
        return new Promise(e =>
        {
            TimerSystem_1.GameplayTimerSystem.Next(() =>
            {
                e()
            })
        })
    }
    async QTM()
    {
        if (!Info_1.Info.IsPs5Platform() && !Info_1.Info.IsXSXPlatform()) return ScreenShotManager_1.ScreenShotManager.TakeFullScreenShotToTextureAsync();
        UE.LGUIBPLibrary.ResetGlobalBlurUIItem(GlobalData_1.GlobalData.GameInstance.GetWorld());
        try
        {
            return await this.c2a(), await this.c2a(), await this.c2a(), await ScreenShotManager_1.ScreenShotManager.TakeFullScreenShotToTextureAsync()
        }
        finally
        {
            UiBlurLogic_1.UiBlurLogic.ResumeTopUiRenderAfterBlur()
        }
    }
}
exports.WheelTowerSeasonMedalView = WheelTowerSeasonMedalView;
class WheelTowerSeasonBgItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.$pt = void 0;
        this.HTy = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.SpineSkeletonAnimationComponent]]
    }
    OnStart()
    {
        this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem);
        this.HTy = this.GetItem(0)?.GetOwner()?.GetComponentByClass(UE.LGUIPlayTweenComponent.StaticClass());
        this.HTy.Play()
    }
    GetSequencePlayer()
    {
        return this.$pt
    }
    GetTweenComponent()
    {
        return this.HTy
    }
    StopAllTweenAndSpine()
    {
        this.HTy.Stop();
        this.GetSpine(1).SetTimeScale(0)
    }
}
exports.WheelTowerSeasonBgItem = WheelTowerSeasonBgItem;
//# sourceMappingURL=WheelTowerSeasonMedalView.js.map
