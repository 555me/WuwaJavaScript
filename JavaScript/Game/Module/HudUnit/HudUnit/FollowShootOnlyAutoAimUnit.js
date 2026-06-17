"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FollowShootOnlyAutoAimUnit = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    HudUnitBase_1 = require("../HudUnitBase");
class FollowShootOnlyAutoAimUnit extends HudUnitBase_1.HudUnitBase {
    constructor() {
        super(...arguments), this.Kti = void 0, this.YZm = void 0, this.zZm = void 0, this.SPe = void 0, this
            .dce = !1, this.Yti = !1, this.kQ_ = !1
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem]
        ]
    }
    OnStart() {
        this.Kti = this.GetItem(0), this.YZm = this.GetItem(1), this.zZm = this.GetItem(2), this.Kti
            ?.SetUIActive(!1), this.YZm?.SetUIActive(!1), this.zZm?.SetUIActive(!1), this.dce = !1, this.Yti = !
            1, this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnBeforeDestroy() {
        this.Kti = void 0, this.YZm = void 0, this.zZm = void 0, this.SPe?.Clear(), this.SPe = void 0, super
            .OnBeforeDestroy()
    }
    SetActive(t) {
        this.IsCreateOrCreating || t !== this.dce && (this.dce = t, this.YZm?.SetUIActive(!1), this.zZm
            ?.SetUIActive(!1), t ? (super.SetActive(!0), this.SPe?.StopSequenceByKey("Close"), this.SPe
                ?.PlaySequencePurely("Start"), this.Yti = !1, this.kQ_ = !1) : (this.SetTargetAimVisible(!1,
                    !1), this.kQ_ = !0, this.SPe?.StopSequenceByKey("Start"), this.SPe?.PlaySequenceAsync(
                    "Close", new CustomPromise_1.CustomPromise)
                .then(() => {
                    this.dce || (this.kQ_ = !1, super.SetActive(!1))
                })))
    }
    SetTargetItemOffset(t, s) {
        this.Kti && (this.Kti.SetAnchorOffsetX(t), this.Kti.SetAnchorOffsetY(s))
    }
    SetTargetAimVisible(t, s) {
        !this.kQ_ && this.Kti && (this.Yti === t ? t && s && this.SPe?.PlaySequencePurely("Start_Red") : (this
            .Yti = t, this.Kti.SetUIActive(t)))
    }
}
exports.FollowShootOnlyAutoAimUnit = FollowShootOnlyAutoAimUnit;
//# sourceMappingURL=FollowShootOnlyAutoAimUnit.js.map
