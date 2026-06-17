"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpringManorLoadingView = void 0;
const UE = require("ue"),
    SpineAnimationQueue_1 = require("../../../../Common/SpineAnimationQueue"),
    LoadingViewBase_1 = require("../../../../Loading/View/LoadingViewBase");
class SpringManorLoadingView extends LoadingViewBase_1.LoadingViewBase {
    constructor() {
        super(...arguments), this.Bxg = [], this.kxg = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.SpineSkeletonAnimationComponent],
            [3, UE.SpineSkeletonAnimationComponent],
            [4, UE.SpineSkeletonAnimationComponent],
            [5, UE.SpineSkeletonAnimationComponent],
            [6, UE.UINiagara]
        ]
    }
    OnStart() {
        super.OnStart(), this.Bxg.push(new SpineAnimationQueue_1.SpineAnimationQueue(this.GetSpine(2)),
            new SpineAnimationQueue_1.SpineAnimationQueue(this.GetSpine(3)), new SpineAnimationQueue_1
            .SpineAnimationQueue(this.GetSpine(4)), new SpineAnimationQueue_1.SpineAnimationQueue(this
                .GetSpine(5))), this.Bxg.forEach(e => {
            e.PushAnimation(0, "start", !1), e.PushAnimation(0, "idle", !0)
        }), this.kxg = this.GetUiNiagara(6)
    }
    UpdateProgressRate(e) {
        this.kxg?.SetNiagaraVarFloat("Dissolve", e)
    }
    UpdateShowTipsUi(e, i) {
        this.GetText(1)
            ?.ShowTextNew(i)
    }
    UpdateProgressValue(e) {}
}
exports.SpringManorLoadingView = SpringManorLoadingView;
//# sourceMappingURL=SpringManorLoadingView.js.map
