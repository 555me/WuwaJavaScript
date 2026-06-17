"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorFightLevelItem = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../../../../Common/LevelSequencePlayer"),
    ScrollingTipsController_1 = require("../../../../../ScrollingTips/ScrollingTipsController"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder"),
    MotorFightLevelDetailView_1 = require("../MotorFightLevelDetailView"),
    MOTOR_FIGHT_LOCK_LEVEL_TEXTURE_PATH =
    "/Game/Aki/UI/UIResources/UiActivity/Image/Activity31/MotorcycleBattle/Level/T_MotorcycleLevelLock.T_MotorcycleLevelLock";
class MotorFightLevelItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.m_i = void 0, this.TDe = void 0, this.SPe = void 0, this.Fr = () => {
            if (!this.m_i.IsUnLock) return this.m_i.IsReachUnlockTime() ? void ScrollingTipsController_1
                .ScrollingTipsController.ShowTipsByTextId("MotorFightGame_LevelCondition_01") : (e =
                    MultiTextLang_1.configMultiTextLang.GetLocalTextNew(
                        "MotorFightGame_LevelCondition_02"), e = ModelManager_1.ModelManager
                    .ActivityModel.GetRemainTimeText(this.m_i.UnlockTime, e),
                    void ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText(e));
            var e = ActivityControllerHolder_1.ActivityControllerHolder.MotorFightController
                .GetMotorFightActivityData();
            e.HasLastSavedLevelData() ? UiManager_1.UiManager.OpenView("MotorFightArchiveTip", this.m_i
                .Id) : (e = new MotorFightLevelDetailView_1.MotorFightLevelDetailViewModel(e, this.m_i),
                    UiManager_1.UiManager.OpenView("MotorFightLevelDetailView", e), this.m_i
                    .HasLevelRedDot && (this.m_i.ReadLevelRedDot(), EventSystem_1.EventSystem.Emit(
                        EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.m_i.ActivityId)), this
                    .GetItem(10)
                    ?.SetUIActive(!1))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UITexture],
            [3, UE.UITexture],
            [4, UE.UITexture],
            [5, UE.UITexture],
            [6, UE.UITexture],
            [7, UE.UIArtText],
            [8, UE.UISprite],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UITexture],
            [14, UE.UITexture],
            [13, UE.UITexture],
            [15, UE.UIText],
            [16, UE.UIItem],
            [17, UE.UIText],
            [18, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.Fr]
        ]
    }
    OnStart() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    Refresh(e) {
        var i = (this.m_i = e)
            .IsUnLock ? e.Type : 3,
            i = ConfigManager_1.ConfigManager.MotorFightConfig.GetMotorFightLevelType(i),
            i = (this.SetTextureByPath(i.Hold, this.GetTexture(1)), this.SetTextureByPath(i.Mask, this
                    .GetTexture(2)), this.SetTextureByPath(i.Light, this.GetTexture(3)), this.SetTextureByPath(i
                    .Bg, this.GetTexture(4)), this.SetTextureByPath(i.Title, this.GetTexture(6)), e.IsUnLock ? e
                .LevelTexture : MOTOR_FIGHT_LOCK_LEVEL_TEXTURE_PATH),
            i = (this.SetTextureByPath(i, this.GetTexture(5)), 2 === e.Type);
        this.GetArtText(7)
            ?.SetUIActive(!i), this.GetArtText(7)
            ?.SetText(e.Number), this.GetSprite(8)
            ?.SetUIActive(i), this.GetItem(9)
            ?.SetUIActive(!e.IsUnLock), this.GetItem(10)
            ?.SetUIActive(e.HasLevelRedDot), this.GetItem(11)
            ?.SetUIActive(!i && e.IsFinished), this.GetTexture(12)
            ?.SetUIActive(!1), this.GetTexture(14)
            ?.SetUIActive(!1), this.GetTexture(13)
            ?.SetUIActive(!1), this.GetItem(16)
            ?.SetUIActive(i && e.IsUnLock), this.lwr(), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(17),
                "MotorFightGame_LevelBestScore", e.BestScore), this.MOg(), e.PreMotorFightLevelData && (i = e
                .Row - e.PreMotorFightLevelData.Row, e = this.vah(i), this.GetTexture(e)
                ?.SetUIActive(!0)), this.m_i && !this.m_i.IsUnLock ? this.kot() : this.xHe()
    }
    MOg() {
        var e;
        this.m_i.IsUnLock || (this.m_i.IsReachUnlockTime() ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(
            15), "MotorFightGame_LevelCondition_01") : (e = MultiTextLang_1.configMultiTextLang
            .GetLocalTextNew("MotorFightGame_LevelCondition_02"), e = ModelManager_1.ModelManager
            .ActivityModel.GetRemainTimeText(this.m_i.UnlockTime, e), this.GetText(15)
            ?.SetText(e)))
    }
    vah(e) {
        return 0 === e ? 12 : -1 === e ? 13 : 14
    }
    lwr() {
        var e;
        (this.m_i.HasLevelRedDot || this.m_i.IsFinished) && (e = this.m_i.HasLevelRedDot ? "NewLevel" :
            "Complete", this.SPe?.PlayLevelSequenceByName(e))
    }
    hmd() {
        this.m_i && this.m_i.IsUnLock && this.Refresh(this.m_i)
    }
    kot() {
        this.xHe(), this.TDe = TimerSystem_1.GameplayTimerSystem.Forever(() => {
            this.MOg(), this.hmd()
        }, TimeUtil_1.TimeUtil.InverseMillisecond)
    }
    xHe() {
        void 0 !== this.TDe && (TimerSystem_1.GameplayTimerSystem.Remove(this.TDe), this.TDe = void 0)
    }
    OnBeforeDestroy() {
        this.SPe && (this.SPe.Clear(), this.SPe = void 0)
    }
    GetNavigationItem() {
        return this.GetItem(18)
    }
}
exports.MotorFightLevelItem = MotorFightLevelItem;
//# sourceMappingURL=MotorFightLevelItem.js.map
