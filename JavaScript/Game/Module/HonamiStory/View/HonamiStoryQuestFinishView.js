"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryQuestFinishView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    HonamiStoryDefine_1 = require("../HonamiStoryDefine");
class HonamiStoryQuestFinishView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.TMm = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText]
        ]
    }
    OnStart() {
        this.TMm = this.OpenParam, this.UiViewSequence?.AddSequenceFinishEvent("Start", () => {
            TimerSystem_1.GameplayTimerSystem.Next(() => {
                this.CloseMe()
            })
        })
    }
    OnBeforeShow() {
        this.Og()
    }
    Og() {
        var i = this.TMm;
        if (i) {
            var t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i.GetNameKey()),
                r = this.GetText(1),
                i = i.Config;
            let e = "";
            e = 1 !== i.TaskType ? (r?.SetRichText(!1), t) : (r?.SetRichText(!0), StringUtils_1.StringUtils
                .Format(HonamiStoryDefine_1.RICHTXT_QUEST, t)), r?.SetText(e)
        }
    }
}
exports.HonamiStoryQuestFinishView = HonamiStoryQuestFinishView;
//# sourceMappingURL=HonamiStoryQuestFinishView.js.map
