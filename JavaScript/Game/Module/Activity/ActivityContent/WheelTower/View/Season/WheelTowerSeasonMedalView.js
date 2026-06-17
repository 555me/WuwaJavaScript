"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerSeasonMedalView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../../Core/Common/Log"),
    MultiTextLang_1 = require("../../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiAsyncTask_1 = require("../../../../../../Ui/Base/UiAsyncTask"),
    UiTickViewBase_1 = require("../../../../../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../../../Ui/UiManager"),
    ScreenShotManager_1 = require("../../../../../ScreenShot/ScreenShotManager"),
    GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    WheelTowerSeasonMedalItem_1 = require("./WheelTowerSeasonMedalItem"),
    WheelTowerStageMedalItem_1 = require("./WheelTowerStageMedalItem");
class WheelTowerSeasonMedalView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.tsv = void 0, this.w0f = void 0, this.Wnv = () =>
            new WheelTowerSeasonMedalItem_1.WheelTowerSeasonMedalItem, this.isv = () =>
            new WheelTowerStageMedalItem_1.WheelTowerStageMedalItem, this.AMo = () => {
                this.CloseMe()
            }, this.rsv = () => {
                UiManager_1.UiManager.OpenView("WheelTowerSeasonOverviewView")
            }, this.Fwn = () => {
                this.b_c()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UISprite],
            [3, UE.UIText],
            [4, UE.UITexture],
            [5, UE.UIText],
            [6, UE.UIButtonComponent],
            [7, UE.UIItem],
            [8, UE.UIHorizontalLayout],
            [9, UE.UIItem],
            [10, UE.UIHorizontalLayout],
            [11, UE.UIItem],
            [12, UE.UIButtonComponent],
            [13, UE.UIItem]
        ], this.BtnBindInfo = [
            [6, this.rsv],
            [12, this.Fwn]
        ]
    }
    async OnBeforeStartAsync() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(this
                .GetItem(1)
                .GetOwner()), this.lqe.SetHelpBtnActive(!1), this.lqe.SetCloseCallBack(this.AMo), await this
            .osv(), this.tsv = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(8), this.Wnv), this
            .w0f = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(10), this.isv)
    }
    async osv() {
        var e = (ConfigManager_1.ConfigManager.WheelTowerConfig?.GetSeasonConfig(this.nsv()))
            ?.BossBgPrefab;
        e && await this.LoadPrefabAsync(e, this.GetItem(0))
    }
    OnStart() {
        this.ssv(), this.asv(), this.A0f(), this.hsv(), this.lsv(), this._sv()
    }
    _sv() {
        var e = ModelManager_1.ModelManager.WheelTowerModel,
            t = this.nsv();
        e.MarkSeasonMedalsRead(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .RefreshCommonActivityRedDot, e.ActivityData.Id)
    }
    lsv() {
        this.OpenParam?.AutoShare && this.b_c()
    }
    hsv() {
        var e = this.OpenParam?.HideAllSeasonBtn ?? !1;
        this.GetButton(6)
            ?.RootUIComp.SetUIActive(!e)
    }
    ssv() {
        var e = this.nsv();
        0 !== e && (e = ConfigManager_1.ConfigManager.WheelTowerConfig?.GetSeasonConfig(e)) && (LguiUtil_1
            .LguiUtil.SetLocalTextNew(this.GetText(3), e.Name), this.SetTextureByPath(e.VersionIconMain,
                this.GetTexture(4)), this.GetText(5)
            ?.SetUIActive(this.Knv()))
    }
    OnTick(e) {
        var t, i;
        !this.Knv() || (i = ModelManager_1.ModelManager.WheelTowerModel?.ActivityData.GetSeasonEndTime() ??
            0) <= 0 || (t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Text_ActiveRemainTime_Text") ??
                "", i = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(i, t) ?? "", this.GetText(5)
                ?.SetText(i))
    }
    asv() {
        var e = ModelManager_1.ModelManager.WheelTowerModel,
            t = this.nsv();
        const i = e.GetSeasonMedalGroupList(t, 0);
        this.GetItem(7)
            ?.SetUIActive(0 < i.length), 0 !== i.length && (e = i.map((e, t) => ({
                GroupId: e.GroupId,
                IsLast: t === i.length - 1
            })), this.tsv?.RefreshByData(e))
    }
    A0f() {
        var e = ModelManager_1.ModelManager.WheelTowerModel,
            t = this.nsv();
        const i = e.GetSeasonMedalGroupList(t, 1);
        e = i.map((e, t) => ({
            GroupId: e.GroupId,
            IsLast: t === i.length - 1
        }));
        this.w0f?.RefreshByData(e)
    }
    nsv() {
        return this.OpenParam?.SeasonId ?? ModelManager_1.ModelManager.WheelTowerModel.ActivityData
            .GetCurrentSeasonId()
    }
    Knv() {
        return this.nsv() === ModelManager_1.ModelManager.WheelTowerModel.ActivityData.GetCurrentSeasonId()
    }
    b_c() {
        var e = new UiAsyncTask_1.UiAsyncTask("OpenShareView", async () => {
            await this.L_c()
        });
        this.RunAsyncTask(e)
    }
    async L_c() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPreparePhotoScreenShot, !1);
        try {
            await this.c2a();
            var e = this.GetButton(12),
                t = this.GetButton(6),
                i = !this.OpenParam?.HideAllSeasonBtn,
                a = (e.RootUIComp.SetUIActive(!1), t.RootUIComp.SetUIActive(!1), await ScreenShotManager_1
                    .ScreenShotManager.TakeFullScreenShotToTextureAsync()),
                r = {
                    ScreenShot: !1,
                    IsHiddenBattleView: !1,
                    HandBookPhotoData: void 0,
                    BabelTowerSettlementViewData: void 0,
                    PrepareFullScreenShot: !0,
                    GachaData: void 0,
                    FragmentMemory: void 0,
                    RoleSkinData: void 0,
                    ExternalTexture: a,
                    DateText: TimeUtil_1.TimeUtil.DateFormat2(new Date(TimeUtil_1.TimeUtil
                    .GetServerTimeStamp())),
                    ShareId: 10
                };
            await UiManager_1.UiManager.OpenViewAsync("PhotoSaveView", r), e.RootUIComp.SetUIActive(!0), t
                .RootUIComp.SetUIActive(i)
        } catch (e) {
            e instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("UiCore", 43, "打开分享界面异常", e,
                ["error", e.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("UiCore", 43, "打开分享界面异常",
                ["error", e])
        } finally {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPreparePhotoScreenShot, !0)
        }
    }
    async c2a() {
        return new Promise(e => {
            TimerSystem_1.GameplayTimerSystem.Next(() => {
                e()
            })
        })
    }
}
exports.WheelTowerSeasonMedalView = WheelTowerSeasonMedalView;
//# sourceMappingURL=WheelTowerSeasonMedalView.js.map
