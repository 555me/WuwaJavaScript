"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikeAchieveTogTempRecordItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    RoguelikeAchieveDefine_1 = require("./RoguelikeAchieveDefine");
class RoguelikeAchieveTogTempRecordItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.sui = void 0, this.Pg0 = e => {
            this.sui?.(e)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UISprite],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UITexture]
        ], this.BtnBindInfo = [
            [0, this.Pg0]
        ]
    }
    OnStart() {
        this.SetUiActive(!1), this.GetText(2)
            ?.SetUIActive(!1), this.Dg0(!1), this.SetToggleState(!1, !1)
    }
    OnBeforeDestroy() {
        this.sui = void 0
    }
    Refresh(e, i) {
        e ? (this.SetUiActive(!0), this.Eg0(i), this.Ug0(e)) : (this.SetUiActive(!1), this.SetToggleState(!1, !
            1))
    }
    BindOnToggleStateChanged(e) {
        this.sui = e
    }
    SetToggleState(e, i) {
        e = e ? 1 : 0;
        this.GetExtendToggle(0)
            ?.SetToggleStateForce(e, i)
    }
    Eg0(e) {
        e = e ? RoguelikeAchieveDefine_1.RoguelikeAchieveDefine.RoguelikeAchieveUnSavedStateIconPath :
            RoguelikeAchieveDefine_1.RoguelikeAchieveDefine.RoguelikeAchieveSavedStateIconPath;
        this.SetSpriteByPath(e, this.GetSprite(1), !1)
    }
    Ug0(e) {
        var i, t, e = e.RoguelikeInfo?.RoleEntry.ConfigId ?? 0;
        !(e <= 0) && (i = (t = (e = ModelManager_1.ModelManager.RoguelikeModel.GetRoguelikeRoleData(e))
                ?.GetRoleConfig())
            ?.RoleHeadIconCircle, e) && t && i ? (t = e.GetRoleSkinId(), this.Dg0(!0), this.SetRoleSkinIcon(i,
            this.GetTexture(4), t)) : this.Dg0(!1)
    }
    Dg0(e) {
        this.GetItem(3)
            ?.SetUIActive(e), this.GetTexture(4)
            ?.SetUIActive(e)
    }
}
exports.RoguelikeAchieveTogTempRecordItem = RoguelikeAchieveTogTempRecordItem;
//# sourceMappingURL=RoguelikeAchieveTogTempRecordItem.js.map
