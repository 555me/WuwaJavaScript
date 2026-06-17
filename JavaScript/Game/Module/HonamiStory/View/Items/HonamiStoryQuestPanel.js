"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryQuestPanel = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    PublicUtil_1 = require("../../../../Common/PublicUtil"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    HonamiStoryDefine_1 = require("../../HonamiStoryDefine"),
    HonamiStoryUtil_1 = require("../../HonamiStoryUtil");
class HonamiStoryQuestPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Ofm = void 0, this.Gfm = void 0, this.Ffm = () => new HonamiStoryQuestItem,
            this.Nfm = () => {
                UiManager_1.UiManager.OpenView("HonamiStoryQuestView")
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent],
            [2, UE.UIText],
            [3, UE.UIScrollViewWithScrollbarComponent],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIVerticalLayout],
            [7, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.Nfm]
        ]
    }
    async OnBeforeStartAsync() {
        await super.OnBeforeStartAsync(), this.Ofm = new GenericScrollViewNew_1.GenericScrollViewNew(this
            .GetScrollViewWithScrollbar(3), this.Ffm), this.Gfm = new GenericLayout_1.GenericLayout(this
            .GetVerticalLayout(6), this.Ffm)
    }
    Refresh(e = !0) {
        var i = HonamiStoryUtil_1.HonamiStoryUtil.CheckInActivityQuest(),
            t = ModelManager_1.ModelManager.HonamiStoryModel.GetQuestDataListByQuestType(1),
            i = (i && 0 < t.length && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), t[0].GetNameKey()),
                    this.Ofm?.RefreshByData(t)), this.GetItem(0)
                .SetUIActive(i && 0 < t.length), ModelManager_1.ModelManager.FunctionModel?.IsOpen(10113) ?? !1
                );
        let r = e && i;
        r && (0 === (t = ModelManager_1.ModelManager.HonamiStoryModel.GetQuestDataListByQuestType(2))
                .length ? r = !1 : this.Gfm?.RefreshByData(t)), this.GetItem(5)
            .SetUIActive(r)
    }
}
exports.HonamiStoryQuestPanel = HonamiStoryQuestPanel;
class HonamiStoryQuestItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [2, UE.UISprite],
            [1, UE.UISprite],
            [0, UE.UIText]
        ]
    }
    Refresh(i, e, t) {
        var r = i.TaskType,
            n = this.GetText(0);
        if (1 === r) {
            n?.SetRichText(!0);
            r = i.GetTreeShowData()
                ?.MainStepInfo;
            let e = "";
            r && (e = PublicUtil_1.PublicUtil.GetConfigTextByKey(r.TidTitle)), n?.SetText(StringUtils_1
                .StringUtils.Format(HonamiStoryDefine_1.RICHTXT_QUEST, e))
        } else {
            r = i.Config, i = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i.GetNameKey());
            1 !== r.TaskType ? (n?.SetRichText(!1), n?.SetText(i)) : (n?.SetRichText(!0), n?.SetText(
                StringUtils_1.StringUtils.Format(HonamiStoryDefine_1.RICHTXT_QUEST, i)))
        }
        this.GetSprite(2)
            .SetUIActive(!1), this.GetSprite(1)
            .SetUIActive(!0)
    }
}
//# sourceMappingURL=HonamiStoryQuestPanel.js.map
