"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleLevelAttachItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    AutoAttachItem_1 = require("../../../AutoAttach/AutoAttachItem"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    MotorcycleDevelopDefine_1 = require("../MotorcycleDevelopDefine");
class MotorcycleLevelAttachItem extends AutoAttachItem_1.AutoAttachItem {
    constructor() {
        super(...arguments), this.OnClickAttachItem = void 0, this.OnSelectAttachItem = void 0, this
            .CheckToggleCanClick = void 0, this.GetSelectAnimEnable = void 0, this.Pe = void 0, this.Hea =
            void 0, this.Ypt = !1, this.kqe = () => {
                this.OnClickAttachItem?.(this)
            }, this.UHl = () => !!this.Pe && (!this.CheckToggleCanClick || this.CheckToggleCanClick(this.Pe))
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIArtText],
            [2, UE.UISprite],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    OnStart() {
        this.GetExtendToggle(0)
            .CanExecuteChange.Bind(this.UHl)
    }
    OnRefreshItem(t) {
        if (t) {
            this.Pe = t, this.AOn();
            var i = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetCurLevel(),
                s = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetCurExp(),
                h = i === ConfigManager_1.ConfigManager.MotorConfig.GetAllMotorLevelList()
                .length,
                o = t.Level === i,
                i = t.Level < i,
                i = h || i;
            let e = 0;
            var r = this.GetArtText(1),
                r = (r.SetText(t.Level.toString()), r.SetColor(i ? UE.Color.FromHex("9E8257") : UE.Color
                        .FromHex("E1DACE")), this.GetItem(5)
                    .SetUIActive(o), this.GetItem(3)
                    .SetUIActive(!i), this.GetItem(4)
                    .SetUIActive(i), MotorcycleDevelopDefine_1.MOTORCYCLE_DEVELOP_LEVEL_MIN_PROGRESS),
                n = MotorcycleDevelopDefine_1.MOTORCYCLE_DEVELOP_LEVEL_MAX_PROGRESS;
            e = o && !h ? r + s / t.Exp * (n - r) : i ? n : r, this.GetSprite(2)
                .SetUIActive(o), this.GetSprite(2)
                .SetFillAmount(e)
        }
    }
    OnSelect() {
        this.GetSelectAnimEnable && !this.GetSelectAnimEnable() || (this.GetExtendToggle(0)
            ?.SetToggleStateForce(1, !1), this.Hea?.StopCurrentSequence(), this.Hea?.PlaySequencePurely(
                "Select")), this.Ypt = !0, this.OnSelectAttachItem?.(this)
    }
    PlaySelectTween() {
        this.GetExtendToggle(0)
            ?.SetToggleStateForce(1, !1), this.Hea?.StopCurrentSequence(), this.Hea?.PlaySequencePurely(
                "Select")
    }
    OnUnSelect() {
        this.Ypt && (this.Hea?.StopCurrentSequence(), this.Hea?.PlaySequencePurely("Unselect")), this
            .GetExtendToggle(0)
            ?.SetToggleStateForce(0, !1), this.Ypt = !1
    }
    OnMoveItem() {
        this.Ypt && (this.Hea?.StopCurrentSequence(), this.Hea?.PlaySequencePurely("Unselect")), this
            .GetExtendToggle(0)
            ?.SetToggleStateForce(0, !1), this.Ypt = !1
    }
    AOn() {
        void 0 === this.Hea && (this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this
            .Hea?.StopCurrentSequence(), this.Hea?.PlaySequencePurely("Unselect", !0))
    }
}
exports.MotorcycleLevelAttachItem = MotorcycleLevelAttachItem;
//# sourceMappingURL=MotorcycleLevelAttachItem.js.map
