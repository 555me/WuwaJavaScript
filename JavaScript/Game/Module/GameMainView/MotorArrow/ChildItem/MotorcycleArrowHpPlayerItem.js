"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleArrowHpPlayerItem = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    BattleUiTweenAnimPlayer_1 = require("../../../BattleUi/Views/BattleUiTweenAnimPlayer"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    DigitScroll_1 = require("../Utilities/DigitScroll"),
    MotorcycleUtil_1 = require("../Utilities/MotorcycleUtil"),
    SCROLL_DURATION = 500,
    HURT_EVENT_NAME = "play_ui_moto_battle_hurt_start";
class MotorcycleArrowHpPlayerItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.HpText = void 0, this.VNd = void 0, this.$pt = void 0, this.zna = -1, this
            .Lpi = !0, this.hOg = new DigitScroll_1.DigitScroll, this.Eah = new BattleUiTweenAnimPlayer_1
            .BattleUiTweenAnimPlayer, this.VZf = () => {
                this.InitPlayerData()
            }, this.IHd = () => {
                this.RefreshHpInfo()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [1, UE.UIArtText],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem]
        ]
    }
    OnStart() {
        this.HpText = this.GetArtText(1), this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this
                .RootItem), this.Eah.InitTweenAnim(2, this.GetItem(2)), this.Eah.InitTweenAnim(3, this.GetItem(
                3)), this.Eah.InitTweenAnim(4, this.GetItem(4)), this.Eah.InitTweenAnim(5, this.GetItem(5)),
            this.hOg.Init(0, 0, SCROLL_DURATION)
    }
    OnBeforeShow() {
        this.OnAddEventListener(), this.InitPlayerData(), this.$pt.PlaySequencePurely("Start")
    }
    OnBeforeHide() {
        this.OnRemoveEventListener()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnKscPlayerHpChanged, this.IHd), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnKscPlayerCreate, this.VZf)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnKscPlayerHpChanged, this.IHd), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnKscPlayerCreate, this.VZf)
    }
    InitPlayerData() {
        var e = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel?.KscPlayerEntity;
        e && (e = e.GetSkillComp()
            ?.AttrSet_?.Attrs_) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("UiComponent", 85,
            "[摩托战斗]UI初始化角色生命值成功"), this.VNd = e, this.RefreshHpInfo())
    }
    RefreshHpInfo() {
        let e = 0;
        this.VNd && (e = this.VNd.Get(3) ?? 0), this.zna !== e && (this.Lpi ? (this.hOg.Reset(e), this.HpText
            ?.SetText(MotorcycleUtil_1.MotorcycleUtil.CompactNumberFormat(e))) : (this.hOg.SetTarget(e),
            this.$pt.StopPlayingSequence(), e > this.zna ? (this.Eah.PlayTweenAnim(5), this.Eah
                .PlayTweenAnim(3)) : (this.Eah.PlayTweenAnim(4), this.Eah.PlayTweenAnim(2),
                AudioSystem_1.AudioSystem.PostEvent(HURT_EVENT_NAME))), this.Lpi = !1, this.zna = e)
    }
    OnTick(e) {
        this.hOg.IsFinished() || (e = this.hOg.Tick(e), this.HpText?.SetText(MotorcycleUtil_1.MotorcycleUtil
            .CompactNumberFormat(Math.floor(e))))
    }
}
exports.MotorcycleArrowHpPlayerItem = MotorcycleArrowHpPlayerItem;
//# sourceMappingURL=MotorcycleArrowHpPlayerItem.js.map
