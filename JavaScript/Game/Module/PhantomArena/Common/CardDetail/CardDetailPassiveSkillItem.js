"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CardDetailPassiveSkillItem = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class CardDetailPassiveSkillItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIItem],
            [2, UE.UIText],
            [4, UE.UISprite],
            [3, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UIText]
        ]
    }
    _Fe(t) {
        var i;
        !t || StringUtils_1.StringUtils.IsBlank(t.ConditionDesc) ? this.GetItem(1)
            .SetUIActive(!1) : (this.GetItem(1)
                .SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), t.ConditionDesc, t
                    .CurrentProgress, t.MaxProgress), i = this.GetText(5), StringUtils_1.StringUtils.IsBlank(t
                    .Title) || LguiUtil_1.LguiUtil.SetLocalTextNew(i, t.Title), i.SetChangeColor(!!t
                    .TitleChangeColor, i.changeColor))
    }
    Nqe(t) {
        var i, e = this.GetText(3);
        t && 0 !== t.MaxProgress ? (e.SetUIActive(!0), StringUtils_1.StringUtils.IsBlank(t.Icon) || this
            .SetSpriteByPath(t.Icon, this.GetSprite(4), !0), i = t.CurrentProgress >= t.MaxProgress ?
            "PhantomBattle_1163" : "PhantomBattle_1162", LguiUtil_1.LguiUtil.SetLocalTextNew(e, i, t
                .CurrentProgress, t.MaxProgress)) : e.SetUIActive(!1)
    }
    lXm(t) {
        t && (this.GetItem(1)
            .SetUIActive(!1), this.GetSprite(4)
            .SetUIActive(!1), this.GetText(3)
            .SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), t.TextArg.TextKey, ...t
                .TextArg.Params))
    }
    _Xm(t) {
        this._Fe(t), this.Nqe(t)
    }
    XNm(t) {
        this.GetItem(6)
            .SetUIActive(void 0 !== t), t && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7),
                "PhantomBattle_1161", t.CurrentEffectCount, t.TotalEffectCount)
    }
    Refresh(t) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), t.Desc, ...t.Params), this._Xm(t.FieldData
            ?.OutData), this.lXm(t.FieldData?.InData), this.XNm(t.EffectCountData)
    }
}
exports.CardDetailPassiveSkillItem = CardDetailPassiveSkillItem;
//# sourceMappingURL=CardDetailPassiveSkillItem.js.map
