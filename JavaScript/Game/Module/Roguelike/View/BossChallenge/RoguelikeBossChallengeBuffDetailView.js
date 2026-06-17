"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikeBossChallengeBuffDetailView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    RoguelikeBossChallengeBuffListItem_1 = require("./RoguelikeBossChallengeBuffListItem"),
    RoguelikeBossChallengeDefine_1 = require("./RoguelikeBossChallengeDefine");
class RoguelikeBossChallengeBuffDetailView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.yf0 = void 0, this.lPe = () => {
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
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(this
            .lPe), this.yf0 = new RoguelikeBossChallengeBuffListItem_1.RoguelikeBossChallengeBuffListItem, this
            .AddChild(this.yf0), await this.yf0.CreateThenShowByActorAsync(this.GetItem(1)
                .GetOwner())
    }
    OnStart() {
        this.TJ1()
    }
    OnBeforeDestroy() {
        this.lqe = void 0, this.yf0 = void 0
    }
    TJ1() {
        var [e, i] = this.OpenParam;
        if (e) {
            e = ConfigManager_1.ConfigManager.RoguelikeConfig?.GetRogueTowerConfig(e);
            if (e) {
                var s, e = e.Buffs ?? [],
                    t = new Set,
                    o = [];
                for (const n of e) 0 === n || t.has(n) || (t.add(n), (s = new RoguelikeBossChallengeDefine_1
                        .RoguelikeBossChallengeBuffData)
                    .Id = n, s.IsActive = n === i, s.DescMode = 1, o.push(s));
                this.yf0?.RefreshBuffList(o)
            }
        }
    }
}
exports.RoguelikeBossChallengeBuffDetailView = RoguelikeBossChallengeBuffDetailView;
//# sourceMappingURL=RoguelikeBossChallengeBuffDetailView.js.map
