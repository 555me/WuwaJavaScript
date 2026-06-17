"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerSeasonReviewView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../../../Common/TimeUtil"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiAsyncTask_1 = require("../../../../../../Ui/Base/UiAsyncTask"),
    UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../../../../Ui/UiManager"),
    ScreenShotManager_1 = require("../../../../../ScreenShot/ScreenShotManager"),
    GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout"),
    WheelTowerSeasonMedalItem_1 = require("./WheelTowerSeasonMedalItem"),
    WheelTowerStageMedalItem_1 = require("./WheelTowerStageMedalItem");
class WheelTowerSeasonReviewView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.tsv = void 0, this.w0f = void 0, this.Wnv = () =>
            new WheelTowerSeasonMedalItem_1.WheelTowerSeasonMedalItem, this.isv = () =>
            new WheelTowerStageMedalItem_1.WheelTowerStageMedalItem, this.tWt = () => {
                this.CloseMe()
            }, this.Fwn = () => {
                this.b_c()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIHorizontalLayout],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIHorizontalLayout],
            [6, UE.UIItem],
            [7, UE.UIButtonComponent],
            [8, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [7, this.tWt],
            [8, this.Fwn]
        ]
    }
    OnStart() {
        this.tsv = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2), this.Wnv), this.w0f =
            new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(5), this.isv), this.asv(), this.A0f()
    }
    asv() {
        var e = this.nsv();
        const i = ModelManager_1.ModelManager.WheelTowerModel.GetSeasonMedalGroupList(e, 0);
        e = i.map((e, t) => ({
            GroupId: e.GroupId,
            IsLast: t === i.length - 1,
            DisableInteract: !0,
            HideDetails: !0
        }));
        this.tsv?.RefreshByData(e)
    }
    A0f() {
        var e = this.nsv();
        const i = ModelManager_1.ModelManager.WheelTowerModel.GetSeasonMedalGroupList(e, 1);
        e = i.map((e, t) => ({
            GroupId: e.GroupId,
            IsLast: t === i.length - 1,
            DisableInteract: !0
        }));
        this.w0f?.RefreshByData(e)
    }
    nsv() {
        return this.OpenParam?.SeasonId ?? ModelManager_1.ModelManager.WheelTowerModel.ActivityData
            .GetCurrentSeasonId()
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
            var e = {
                ScreenShot: !1,
                IsHiddenBattleView: !1,
                HandBookPhotoData: void 0,
                BabelTowerSettlementViewData: void 0,
                PrepareFullScreenShot: !0,
                GachaData: void 0,
                FragmentMemory: void 0,
                RoleSkinData: void 0,
                ExternalTexture: await ScreenShotManager_1.ScreenShotManager
                    .TakeFullScreenShotToTextureAsync(),
                DateText: TimeUtil_1.TimeUtil.DateFormat2(new Date(TimeUtil_1.TimeUtil
                .GetServerTimeStamp())),
                ShareId: 10
            };
            await UiManager_1.UiManager.OpenViewAsync("PhotoSaveView", e)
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
exports.WheelTowerSeasonReviewView = WheelTowerSeasonReviewView;
//# sourceMappingURL=WheelTowerSeasonReviewView.js.map
