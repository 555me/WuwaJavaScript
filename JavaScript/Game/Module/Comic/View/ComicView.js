"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ComicView = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    ComicPanel_1 = require("./ComicPanel");
class ComicView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.OpenParam = void 0, this.slp = void 0, this.KFp = void 0, this.aPe = () => {
            this.KFp || this.NextPageAsync()
        }, this.alp = () => {
            this.CloseMe()
        }, this.hlp = () => {
            this.CloseMe()
        }, this.Wpu = (e, i) => {
            "Sequence_Comic_Switch" === i && this.KFp?.SetResult()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem]
        ]
    }
    GetExtraResourceId(e) {
        e = e.ComicId;
        return ConfigManager_1.ConfigManager.ComicConfig.GetComicDisplayConfig(e)
            ?.ResourceId ?? ""
    }
    async OnBeforeStartAsync() {
        this.RootActor.OnSequencePlayEvent.Bind(this.Wpu);
        var e = this.OpenParam.ComicId,
            e = (this.slp = new ComicPanel_1.ComicPanel, {
                ComicConfigId: e,
                OnSkip: this.alp,
                OnComplete: this.hlp
            });
        await this.slp.CreateThenShowByActorAsync(this.GetItem(0)
            .GetOwner(), e), this.slp.NextPageDelegate = this.aPe
    }
    async NextPageAsync() {
        this.KFp || (this.KFp = new CustomPromise_1.CustomPromise, this.UiViewSequence
            ?.PlayOrReplaySequenceByName("Switch", !0), await this.KFp.Promise, this.KFp = void 0, this.slp
            ?.NextPage())
    }
    async OnBeforeHideAsync() {
        this.OpenParam.FadeBeforeHide && (ControllerHolder_1.ControllerHolder.ComicController
            .IsFadeBeforeHide = !1, await ControllerHolder_1.ControllerHolder.LevelLoadingController
            .WaitOpenLoading(0, 3, "ComicView_OnBeforeHide"))
    }
}
exports.ComicView = ComicView;
//# sourceMappingURL=ComicView.js.map
