"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorFightHandBookView = void 0;
const UE = require("ue"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    MultiTemplateScrollView_1 = require("../../../../Util/ScrollView/MultiTemplateScrollView"),
    MotorFightGridItem_1 = require("./Item/MotorFightGridItem"),
    MotorFightItemDetailPanel_1 = require("./Item/MotorFightItemDetailPanel"),
    MotorFightTitleItem_1 = require("./Item/MotorFightTitleItem");
class MotorFightHandBookView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.mcg = void 0, this.hLt = 1, this.Scg = [], this.cs1 = void 0, this.lqe =
            void 0, this.dxg = void 0, this.Mcg = void 0, this.kAg = t => this.mcg.GetItemUnlockNum(t), this
            .Bco = (t, i) => {
                this.dxg = t, this.Mcg.RefreshProxyDirectly(this.hLt), this.hLt = i, this.Mcg
                    .RefreshProxyDirectly(i), this.cs1?.Refresh(t), this.PlayOrReplaySequence("Switch")
            }, this.aui = t => !!this.dxg && this.dxg.Id === t, this.AMo = () => {
                this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIMultiTemplateScrollViewComponent],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        this.mcg = this.OpenParam, this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe
            .SetCloseCallBack(this.AMo);
        var t = [],
            t = (this.cs1 = new MotorFightItemDetailPanel_1.MotorFightItemDetailPanel, t.push(this.cs1
                    .CreateThenShowByActorAsync(this.GetItem(1)
                        .GetOwner())), await Promise.all(t), this.Mcg = new MultiTemplateScrollView_1
                .MultiTemplateScrollView(this.GetMultiTemplateScrollViewComponent(2)), this.Ecg(),
                new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.Scg)),
            t = (t.ScrollToGridIndex = 0, t.GridAnimName = "Start", t.PlayGridAnim = !0, this.Mcg.RefreshByData(
                t), this.Mcg.GetProxyByGridIndex(this.hLt)),
            [t, i] = (t && t.Data && this.Bco(t.Data, this.hLt), this.mcg.GetAllItemUnlockNum());
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), "PrefabTextItem_878845910_Text", t, i)
    }
    Ecg() {
        for (const e of this.mcg.GetMotorFightItemTypeList()) {
            var t = new MotorFightTitleItem_1.MotorFightItemTypeTemplateData,
                t = (t.Data = e, t.GetUnlockNum = this.kAg, this.Scg.push(t), this.mcg
                    .GetMotorFightItemDataListByType(e.Id));
            for (const s of t) {
                var i = new MotorFightGridItem_1.MotorFightGridTemplateData;
                i.Data = s, i.OnClickCb = this.Bco, i.IsSelected = this.aui, this.Scg.push(i)
            }
        }
    }
    OnBeforeHide() {
        this.mcg.ReadHandBookRedDot()
    }
}
exports.MotorFightHandBookView = MotorFightHandBookView;
//# sourceMappingURL=MotorFightHandBookView.js.map
