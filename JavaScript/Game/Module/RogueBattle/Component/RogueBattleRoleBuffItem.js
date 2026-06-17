"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RogueBattleRoleBuffItem = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class RogueBattleRoleBuffItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.OnSelectCallback = void 0, this.OnClickBtnDetailCallback =
            void 0, this.BBl = () => {
                this.OnSelectCallback?.(this.GridIndex)
            }, this.PS1 = () => {
                this.OnClickBtnDetailCallback?.(this.GridIndex)
            }, this.Iwn = () => {
                var e;
                this.Pe && (e = ConfigManager_1.ConfigManager.RogueBattleConfig.GetRogueResCharacterBuff(this.Pe
                    .cIc.v9n)) && (0 === ModelManager_1.ModelManager.RogueBattleModel.DescMode ? LguiUtil_1
                    .LguiUtil.SetLocalTextNew(this.GetText(1), e.AffixDescSimple) : LguiUtil_1.LguiUtil
                    .SetLocalTextNew(this.GetText(1), e.AffixDesc, ...e.AffixDescParam))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UISprite],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [0, this.BBl],
            [5, this.PS1]
        ]
    }
    OnBeforeShow() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RogueBattleDescModeChange, this.Iwn)
    }
    OnBeforeHide() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RogueBattleDescModeChange, this.Iwn)
    }
    Refresh(e, t, i) {
        this.Pe = e;
        var s = ConfigManager_1.ConfigManager.RogueBattleConfig.GetRogueResCharacterBuff(e.cIc.v9n);
        s && (this.Iwn(), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), s.AffixTitle), this.GetSprite(2)
            .SetUIActive(!1), this.SetSpriteByPath(s.AffixIcon, this.GetSprite(2), !1, void 0, e => {
                e && this.GetSprite(2)
                    .SetUIActive(!0)
            }), this.GetItem(4)
            .SetUIActive(e.cIc.dws))
    }
    OnSelected(e) {
        this.GetExtendToggle(0)
            .SetToggleState(1, !1)
    }
    OnDeselected(e) {
        this.GetExtendToggle(0)
            .SetToggleState(0, !1)
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        return 0 !== e.length && "FirstBuffDetail" === e[0] && (e = this.GetItem(5)) ? [e, e] : void 0
    }
}
exports.RogueBattleRoleBuffItem = RogueBattleRoleBuffItem;
//# sourceMappingURL=RogueBattleRoleBuffItem.js.map
