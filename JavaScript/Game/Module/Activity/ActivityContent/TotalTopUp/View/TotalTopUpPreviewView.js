"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TotalTopUpPreviewView = void 0;
const UE = require("ue"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    TotalTopUpDefine_1 = require("../TotalTopUpDefine"),
    TotalTopUpViewDefine_1 = require("../TotalTopUpViewDefine");
class TotalTopUpPreviewView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.z9a = void 0, this.Vgt = () => {
            this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var e, i, t, o, s = this.OpenParam;
        s && s.RewardConfig && (e = [], this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)),
            this.lqe.SetCloseCallBack(this.Vgt), this.lqe.SetHelpBtnActive(!1), (t = (i = s.RewardConfig)
                .PreviewContentId) && "" !== t ? (o = TotalTopUpViewDefine_1
                .totalTopUpPreviewSubViewConstructorMap.get(i.PreviewFunction)) ? (this.z9a = new o, o =
                this.z9a.CreateByResourceIdAsync(t, this.GetItem(1)), e.push(o), await Promise.all(e), this
                .z9a.SetUiActive(!0), this.z9a.ShowPreview(s)) : TotalTopUpDefine_1.TotalTopUpUtil.Error(
                "未找到奖励预览子界面构造函数", ["Function", i.PreviewFunction]) : TotalTopUpDefine_1.TotalTopUpUtil
            .Error("奖励预览内容路径为空"))
    }
}
exports.TotalTopUpPreviewView = TotalTopUpPreviewView;
//# sourceMappingURL=TotalTopUpPreviewView.js.map
