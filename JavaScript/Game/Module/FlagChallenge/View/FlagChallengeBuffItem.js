"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlagChallengeBuffItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RedDotController_1 = require("../../../RedDot/RedDotController"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    FlagChallengeUtils_1 = require("../FlagChallengeUtils");
class FlagChallengeBuffItem extends UiPanelBase_1.UiPanelBase {
    constructor(t) {
        super(), this.NTt = void 0, this.dDo = void 0, this.ohC = () => {
            this.NTt?.(this.dDo)
        }, this.dDo = t
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIExtendToggle],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UITexture],
            [6, UE.UIText],
            [7, UE.UIItem],
            [8, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.ohC]
        ]
    }
    OnStart() {
        var t = this.GetItem(8),
            e = this.dDo.Id,
            i = (RedDotController_1.RedDotController.BindRedDot(
                    "RedDotFlagChallengeActivityBuffItemNewlyUnlocked", t, void 0, e), FlagChallengeUtils_1
                .FlagChallengeUtils.GetBuffActivityId(e)),
            i = ModelManager_1.ModelManager.FlagChallengeModel.GetFlagChallengeData(i);
        t.SetUIActive(i.IsBuffNewlyUnlocked(e))
    }
    OnBeforeDestroy() {
        RedDotController_1.RedDotController.UnBindGivenUi("RedDotFlagChallengeActivityBuffItemNewlyUnlocked",
            this.GetItem(8), this.dDo.Id)
    }
    RefreshView() {
        this.GetText(6)
            .SetText(this.dDo.Config.Level.toString()), this.UpdateToggleState(), this.UpdateState()
    }
    UpdateToggleState() {
        var t = this.dDo.IsSelected ? 1 : 0;
        this.GetExtendToggle(1)
            .SetToggleStateForce(t)
    }
    SetClickCallback(t) {
        this.NTt = t
    }
    UpdateState() {
        switch (this.dDo.GetBuffStatus()) {
            case 1:
                this.SetStateActive();
                break;
            case 2:
                this.SetStateTempActive();
                break;
            case 0:
                this.SetStateNotActive()
        }
    }
    SetStateActive() {
        this.xJ1(!0), this.Euo(!1), this.AJ1(3), this.Ost(this.dDo.Config.IconPathActive), this.nhC(!0)
    }
    SetStateTempActive() {
        this.xJ1(!0), this.Euo(!1), this.AJ1(2), this.Ost(this.dDo.Config.IconPathActive), this.nhC(!0)
    }
    SetStateNotActive() {
        this.xJ1(!1), this.Euo(!0), this.AJ1(4), this.Ost(this.dDo.Config.IconPathNormal), this.nhC(!1)
    }
    xJ1(t) {
        this.GetSprite(0)
            .SetUIActive(t)
    }
    Euo(t) {
        this.GetItem(7)
            .SetUIActive(t)
    }
    Ost(t) {
        var e = this.GetTexture(5);
        this.SetTextureByPath(t, e)
    }
    nhC(t) {
        var e = this.GetTexture(5);
        e.SetChangeColor(t, e.changeColor)
    }
    AJ1(t) {
        for (const e of [3, 2, 4]) this.GetItem(e)
            .SetUIActive(t === e)
    }
}
exports.FlagChallengeBuffItem = FlagChallengeBuffItem;
//# sourceMappingURL=FlagChallengeBuffItem.js.map
