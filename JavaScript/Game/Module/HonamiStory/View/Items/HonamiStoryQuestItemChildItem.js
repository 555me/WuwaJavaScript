"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryQuestItemChildItem = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    RICHTXT_SELECTED = "<color=#5988a5>{0}</color>",
    RICHTXT_DESELECTED = "<color=#b3dffa>{0}</color>";
class HonamiStoryQuestItemChildItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ScrollViewDelegate = void 0, this.GridIndex = 0, this.DisplayIndex = 0, this
            .CNe = void 0, this.sOn = void 0, this.Z6c = void 0, this.kqe = () => {
                this.Z6c?.(this)
            }, this.Yai = () => {
                this.lcm()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIExtendToggle],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UISprite],
            [8, UE.UIText],
            [9, UE.UIItem]
        ], this.BtnBindInfo = [
            [4, this.kqe]
        ]
    }
    OnStart() {
        this.GetExtendToggle(4)
            ?.OnStateChange.Add(this.Yai)
    }
    OnBeforeDestroy() {
        this.GetExtendToggle(4)
            ?.OnStateChange.Remove(this.Yai)
    }
    get Data() {
        return this.sOn
    }
    Refresh(t, i, e) {
        this.CNe || (this.CNe = ModelManager_1.ModelManager.HonamiStoryModel.GetActivityData()), this.sOn = t,
            this.lcm(), this.GetText(3)
            .SetUIActive(!1), this.GetText(8)
            .SetUIActive(!1)
    }
    lcm() {
        var t, i = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(this.sOn.GetNameKey()),
            e = this.GetText(2);
        let s = "";
        1 === this.sOn.TaskType ? (t = 1 === this.GetExtendToggle(4)
                .GetToggleState() ? RICHTXT_SELECTED : RICHTXT_DESELECTED, s = StringUtils_1.StringUtils.Format(
                    t, i), e?.SetRichText(!0)) : (t = this.sOn.Config, s = 1 !== t.TaskType ? (e?.SetRichText(!
                1), i) : (e?.SetRichText(!0), t = 1 === this.GetExtendToggle(4)
                .GetToggleState() ? RICHTXT_SELECTED : RICHTXT_DESELECTED, StringUtils_1.StringUtils.Format(
                    t, i))), e?.SetText(s), this.GetItem(9)
            .SetUIActive(this.sOn.IsFinished())
    }
    BindOnClickTask(t) {
        this.Z6c = t
    }
    Clear() {}
    OnSelected() {
        this.GetExtendToggle(4)
            .SetToggleState(1, !1), this.lcm()
    }
    OnDeselected() {
        this.GetExtendToggle(4)
            .SetToggleState(0, !1), this.lcm()
    }
    GetKey(t, i) {
        return this.GridIndex
    }
}
exports.HonamiStoryQuestItemChildItem = HonamiStoryQuestItemChildItem;
//# sourceMappingURL=HonamiStoryQuestItemChildItem.js.map
