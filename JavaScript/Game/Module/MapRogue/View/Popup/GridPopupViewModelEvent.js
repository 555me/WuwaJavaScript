"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GridPopupViewModelEvent = void 0;
const MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    GridPopupViewModelBase_1 = require("./GridPopupViewModelBase");
class GridPopupViewModelEvent extends GridPopupViewModelBase_1.GridPopupViewModelBase {
    constructor() {
        super(...arguments), this.RecommendTip = void 0, this.Button = void 0, this.InfoList = void 0, this
            .EventCost = void 0, this.HasBtnDetail = !1
    }
    async Init() {
        this.GridData.IsExplore || (this.RecommendTip = await this.View.InitRecommendTip()), this.Button =
            await this.View.InitComponentButton(), this.InfoList = await this.View.InitInfoList(), this
            .EventCost = await this.View.InitEventCost()
    }
    RefreshTop() {
        this.EventCost.Refresh(this.GridData)
    }
    GetSubTxtInfo() {
        var i;
        if (0 !== this.GridData.Lv) return i = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(
            "RogueRes_Block_Level"), StringUtils_1.StringUtils.Format(i, this.GridData.Lv.toString())
    }
    RefreshBottom() {
        this.InfoList.Refresh(this.GridData)
    }
    RefreshFunctional() {
        this.GridData.IsExplore || (this.RecommendTip.SetActive(0 !== this.GridData.Lv), this.RecommendTip
            .SetTextChangeColor(this.GameInfo.TeamLv < this.GridData.Lv), this.RecommendTip
            .SetDescriptionByTextId("RogueRes_Block_Recommend_Level", this.GridData.Lv.toString()));
        var i = this.EventAvailable();
        this.Button.SetUiActive(i), i && (this.Button.SetButtonTextByTextId("RogueRes_Block_Move"), this.Button
            .SetButtonFunction(this.MoveButtonFunction))
    }
    GetGuideUiItemAndUiItemForShowEx(i) {
        if (0 !== i.length) return "EventCost" === i[0] ? this.EventCost?.GetGuideUiItemAndUiItemForShowEx(i) :
            "goto" === i[0] ? this.Button?.GetGuideUiItemAndUiItemForShowEx(i) : "InfoList" === i[0] && (i =
                this.InfoList?.GetRootItem()) ? [i, i] : void 0
    }
}
exports.GridPopupViewModelEvent = GridPopupViewModelEvent;
//# sourceMappingURL=GridPopupViewModelEvent.js.map
