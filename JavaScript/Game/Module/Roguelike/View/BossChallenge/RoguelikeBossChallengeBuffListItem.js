"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikeBossChallengeBuffListItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    RoguelikeBossChallengeDebuffItem_1 = require("./RoguelikeBossChallengeDebuffItem");
class RoguelikeBossChallengeBuffListItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Sf0 = void 0, this.CurrentDataList = [], this.Mf0 = () =>
            new RoguelikeBossChallengeDebuffItem_1.RoguelikeBossChallengeDebuffItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIItem]
        ]
    }
    OnStart() {
        this.Sf0 = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(1), this.Mf0,
            this.GetItem(2)
            .GetOwner())
    }
    RefreshBuffList(e) {
        this.CurrentDataList = e, this.Sf0?.RefreshByData(e)
    }
    OnBeforeDestroy() {
        this.Sf0 = void 0, this.CurrentDataList = []
    }
}
exports.RoguelikeBossChallengeBuffListItem = RoguelikeBossChallengeBuffListItem;
//# sourceMappingURL=RoguelikeBossChallengeBuffListItem.js.map
