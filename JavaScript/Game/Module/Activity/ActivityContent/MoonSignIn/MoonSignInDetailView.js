"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MoonSignInDetailView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    UiAsyncTask_1 = require("../../../../Ui/Base/UiAsyncTask"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    RewardItemData_1 = require("../../../ItemReward/RewardData/RewardItemData"),
    ScreenShotManager_1 = require("../../../ScreenShot/ScreenShotManager"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    MoonSignInController_1 = require("./MoonSignInController");
class MoonSignInDetailView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.zid = 0, this.Jid = void 0, this.Zid = void 0, this.erd = void 0, this.ird =
            0, this.SPe = void 0, this.rrd = () => {
                this.ird && this.srd()
            }, this.ard = () => {
                this.ird ? this.srd() : (this.zid--, this.zid <= 0 && (this.zid = 10)), this.SPe
                    ?.StopCurrentSequence(), this.SPe?.PlayLevelSequenceByName("Switch")
            }, this.hrd = () => {
                this.ird ? this.srd() : (this.zid++, 10 < this.zid && (this.zid = 1)), this.SPe
                    ?.StopCurrentSequence(), this.SPe?.PlayLevelSequenceByName("Switch")
            }, this.Awe = () => {
                this.CloseMe()
            }, this.$An = t => {
                "Enter" === t && this.nrd()
            }, this.ZZd = t => {
                this.GetItem(10)
                    .SetUIActive(t), this.GetItem(11)
                    .SetUIActive(t), this.GetButton(6)
                    .RootUIComp.SetUIActive(t)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIButtonComponent],
            [2, UE.UIButtonComponent],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIButtonComponent],
            [10, UE.UIItem],
            [11, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.rrd],
            [1, this.ard],
            [2, this.hrd],
            [6, this.Awe]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivitySequenceEmitEvent, this.$An)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivitySequenceEmitEvent, this.$An)
    }
    async OnBeforeStartAsync() {
        var t = [];
        this.Jid = new IllustratedUnLockItem, t.push(this.Jid.CreateByActorAsync(this.GetItem(3)
            .GetOwner())), this.Zid = new IllustratedLockItem, t.push(this.Zid.CreateByActorAsync(this
            .GetItem(4)
            .GetOwner())), this.erd = new WishingItem, t.push(this.erd.CreateByActorAsync(this.GetItem(5)
            .GetOwner())), await Promise.all(t), this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(
            this.RootItem), this.SPe.BindSequenceCloseEvent(t => {
            "Start01" === t && this.GetButton(0)
                .RootUIComp.SetUIActive(!0)
        }), this.Jid.SetNextAndBackBtnUiActive = this.ZZd
    }
    OnStart() {
        var t = this.OpenParam;
        this.zid = t.MoonId, this.GetButton(0)
            .RootUIComp.SetUIActive(!1), t.Wishing ? this.lrd() : (this.nrd(), this.SPe
                ?.PlayLevelSequenceByName("Start02"))
    }
    lrd() {
        this.Jid?.SetUiActive(!0), this.Zid?.SetUiActive(!1), this.Jid?.RefreshItem(this.zid), this.ird =
            ConfigManager_1.ConfigManager.MoonSignInConfig.GetPhaseOfMoonById(this.zid)
            ?.Reward ?? 0, this.erd?.RefreshItem(this.zid), this.erd?.SetUiActive(!0), this.GetItem(10)
            .SetUIActive(!1), this.GetItem(11)
            .SetUIActive(!1), this.GetButton(6)
            .RootUIComp.SetUIActive(!1), this.SPe?.PlayLevelSequenceByName("Start01")
    }
    urd() {
        this.erd?.SetUiActive(!1)
    }
    nrd() {
        this.urd();
        var t = MoonSignInController_1.MoonSignInController.GetData();
        t && (t = t.CheckPhaseLock(this.zid), this.Jid?.SetUiActive(!t), this.Zid?.SetUiActive(t), (t ? this
                .Zid : this.Jid)
            ?.RefreshItem(this.zid), this.GetItem(10)
            .SetUIActive(!0), this.GetItem(11)
            .SetUIActive(!0))
    }
    srd() {
        this.urd();
        var t, e, i = [];
        for ([t, e] of ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(this.ird)) {
            var s = new RewardItemData_1.RewardItemData(t.ItemId, e);
            i.push(s)
        }
        ControllerHolder_1.ControllerHolder.ItemRewardController.OpenCommonRewardView(1009, i), this.ird = 0,
            this.GetButton(0)
            .RootUIComp.SetUIActive(!1), this.GetItem(10)
            .SetUIActive(!0), this.GetItem(11)
            .SetUIActive(!0), this.GetButton(6)
            .RootUIComp.SetUIActive(!0), this.SPe?.PlayLevelSequenceByName("Next"), this.Jid?.RefreshShareBtn()
    }
    OnBeforeDestroy() {
        this.SPe?.Clear(), this.SPe = void 0
    }
}
exports.MoonSignInDetailView = MoonSignInDetailView;
class IllustratedUnLockItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.SetNextAndBackBtnUiActive = void 0, this.JWi = () => {
            this.b_c()
        }, this.BSd = () => {
            this.GetItem(13)
                .SetUIActive(!0), this.GetButton(15)
                ?.RootUIComp.SetUIActive(!0)
        }, this.kSd = () => {
            this.GetItem(13)
                .SetUIActive(!1), this.GetButton(15)
                ?.RootUIComp.SetUIActive(!1)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIButtonComponent],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UIText],
            [8, UE.UIText],
            [9, UE.UITexture],
            [10, UE.UIItem],
            [11, UE.UIText],
            [12, UE.UIButtonComponent],
            [13, UE.UIItem],
            [14, UE.UIText],
            [15, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [2, this.JWi],
            [12, this.BSd],
            [15, this.kSd]
        ]
    }
    OnStart() {
        this.GetButton(2)
            .RootUIComp.SetUIActive(!1), this.GetItem(13)
            ?.SetUIActive(!1), this.GetButton(15)
            ?.RootUIComp.SetUIActive(!1)
    }
    RefreshItem(t) {
        var e, i = ConfigManager_1.ConfigManager.MoonSignInConfig.GetPhaseOfMoonById(t);
        i && (t = MoonSignInController_1.MoonSignInController.GetData()
            ?.GetMoonPhaseSelect(t)) && (this.SetTextureByPath(i.Texture, this.GetTexture(0)), this
            .SetTextureByPath(i.BuffTexture, this.GetTexture(9)), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                .GetText(1), i.MoonName), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), i.BuffName),
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), i.MoonDes), e = ConfigManager_1
            .ConfigManager.MoonSignInConfig.GetMoonLabelById(t.sid), t = ConfigManager_1.ConfigManager
            .MoonSignInConfig.GetMoonLabelById(t.aid), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4),
                e?.MoonLabelName ?? ""), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), t
                ?.MoonLabelName ?? ""), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), e?.MoonText1 ??
                ""), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), t?.MoonText2 ?? ""), LguiUtil_1
            .LguiUtil.SetLocalTextNew(this.GetText(14), i.BuffDes))
    }
    b_c() {
        this.GetButton(2)
            .RootUIComp.SetUIActive(!1), this.SetNextAndBackBtnUiActive?.(!1);
        var t = new UiAsyncTask_1.UiAsyncTask("OpenShareView", async () => {
            await this.L_c(), this.GetButton(2)
                .RootUIComp.SetUIActive(!0), this.SetNextAndBackBtnUiActive?.(!0)
        });
        this.RunAsyncTask(t)
    }
    async L_c() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPreparePhotoScreenShot, !1);
        try {
            await this.c2a();
            var t = {
                ScreenShot: !1,
                IsHiddenBattleView: !1,
                HandBookPhotoData: void 0,
                BabelTowerSettlementViewData: void 0,
                PrepareFullScreenShot: !0,
                GachaData: void 0,
                FragmentMemory: void 0,
                RoleSkinData: void 0,
                ExternalTexture: await ScreenShotManager_1.ScreenShotManager
                    .TakeFullScreenShotToTextureAsync()
            };
            await UiManager_1.UiManager.OpenViewAsync("PhotoSaveView", t)
        } catch (t) {
            t instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("UiCore", 5, "打开分享界面异常", t,
                ["error", t.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("UiCore", 5, "打开分享界面异常", [
                "error", t
            ])
        } finally {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPreparePhotoScreenShot, !0)
        }
    }
    async c2a() {
        return new Promise(t => {
            TimerSystem_1.GameplayTimerSystem.Next(() => {
                t()
            })
        })
    }
    RefreshShareBtn() {
        var t = ControllerHolder_1.ControllerHolder.ChannelController.CouldShare();
        this.GetButton(2)
            .RootUIComp.SetUIActive(t)
    }
}
class IllustratedLockItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture]
        ]
    }
    RefreshItem(t) {
        t = ConfigManager_1.ConfigManager.MoonSignInConfig.GetPhaseOfMoonById(t);
        t && (this.SetTextureByPath(t.Texture, this.GetTexture(0)), this.SetTextureByPath(t.Texture, this
            .GetTexture(1)))
    }
}
class WishingItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIText],
            [5, UE.UITexture]
        ]
    }
    RefreshItem(t) {
        t = ConfigManager_1.ConfigManager.MoonSignInConfig.GetPhaseOfMoonById(t);
        t && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), t.Talk[0]), LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(1), t.Talk[1]), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(
                2), t.Talk[2]), this.SetTextureByPath(t.Texture, this.GetTexture(0)))
    }
}
//# sourceMappingURL=MoonSignInDetailView.js.map
