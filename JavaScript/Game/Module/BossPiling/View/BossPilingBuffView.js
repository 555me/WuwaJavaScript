"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BossPilingBuffView = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    MultiTemplateScrollView_1 = require("../../Util/ScrollView/MultiTemplateScrollView"),
    BossPilingBuffItem_1 = require("./Item/BossPilingBuffItem"),
    BossPilingBuffTipsPanel_1 = require("./Item/BossPilingBuffTipsPanel");
class BossPilingBuffView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.DataInfo = void 0, this.CaptionItem = void 0, this.DetailPanel = void 0, this
            .MultiScroll = void 0, this.CurSelect = -1, this.CurInfo = void 0, this.LevelSequence = void 0, this
            .Scg = [], this.OZt = i => {
                this.CurSelect = i.BuffId, this.CurInfo = i, this.RefreshTips();
                for (let i = 0; i < this.Scg.length; i++) this.MultiScroll.RefreshProxyDirectly(i)
            }, this.t4C = i => i === this.CurSelect, this.J2i = () => {
                this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIMultiTemplateScrollViewComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.CaptionItem = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.CaptionItem
            .SetCloseCallBack(this.J2i), this.CaptionItem.SetHelpBtnActive(!1), this.DetailPanel =
            new BossPilingBuffTipsPanel_1.BossPilingBuffTipsPanel, await this.DetailPanel
            .CreateThenShowByActorAsync(this.GetItem(4)
                .GetOwner()), this.MultiScroll = new MultiTemplateScrollView_1.MultiTemplateScrollView(this
                .GetMultiTemplateScrollViewComponent(1))
    }
    OnStart() {
        this.LevelSequence = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem()), this.DataInfo =
            this.OpenParam;
        var i = ModelManager_1.ModelManager.BossPilingModel.GetBuffList(this.DataInfo.LevelId, this.DataInfo
            .InGame);
        this.GetItem(5)
            ?.SetUIActive(0 === i.size), this.GetItem(6)
            ?.SetUIActive(0 < i.size), this.DetailPanel.SetUiActive(0 < i.size), 0 !== i.size && (this
                .InitScrollDataList(i), (i = new MultiTemplateScrollView_1
                    .MultiTemplateScrollViewRefreshContext(this.Scg))
                .ScrollToGridIndex = 0, this.MultiScroll.RefreshByData(i), this.RefreshTips())
    }
    InitScrollDataList(i) {
        for (var [e, s] of i) {
            var t = new BossPilingBuffItem_1.BossPilingBuffTitleItemData;
            t.Data = e, this.Scg.push(t);
            for (const o of s) {
                -1 === this.CurSelect && (this.CurSelect = o.BuffId, this.CurInfo = o);
                var h = new BossPilingBuffItem_1.BossPilingBuffItemData;
                h.Data = o, h.OnToggleClicked = this.OZt, h.IsSelectedCb = this.t4C, this.Scg.push(h)
            }
        }
    }
    RefreshTips() {
        this.LevelSequence.PlayOrReplaySequenceByName("Switch"), this.DetailPanel.Refresh(this.CurInfo)
    }
}
exports.BossPilingBuffView = BossPilingBuffView;
//# sourceMappingURL=BossPilingBuffView.js.map
