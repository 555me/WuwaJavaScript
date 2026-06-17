"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ComicView = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../Core/Common/CustomPromise");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
ComicPanel_1 = require("./ComicPanel");
class ComicView extends UiViewBase_1.UiViewBase
{

    constructor()
    {

        super(...arguments);
        this.OpenParam = void 0;
        this.ihp = void 0;
        this.Ykp = void 0;
        this.aPe = () =>
        {

            this.Ykp || this.NextPageAsync()
        };
        this.rhp = () =>
        {

            this.CloseMe()
        };
        this.ohp = () =>
        {

            this.CloseMe()
        };
        this.Wpu = (e, i) =>
        {

            "Sequence_Comic_Switch" === i && this.Ykp?.SetResult()
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem]]
    }
    GetExtraResourceId(e)
    {

        e = e.ComicId;
        return ConfigManager_1.ConfigManager.ComicConfig.GetComicDisplayConfig(e)?.ResourceId ?? ""
    }
    async OnBeforeStartAsync()
    {

        this.RootActor.OnSequencePlayEvent.Bind(this.Wpu);
        var e = this.OpenParam.ComicId;
        e = (this.ihp = new ComicPanel_1.ComicPanel,
        {

            ComicConfigId: e,
            OnSkip: this.rhp,
            OnComplete: this.ohp
        });
        await this.ihp.CreateThenShowByActorAsync(this.GetItem(0).GetOwner(), e);
        this.ihp.NextPageDelegate = this.aPe
    }
    async NextPageAsync()
    {

        this.Ykp || (this.Ykp = new CustomPromise_1.CustomPromise; this.UiViewSequence?.PlayOrReplaySequenceByName("Switch", !0), await this.Ykp.Promise; this.Ykp = void 0; this.ihp?.NextPage())
    }
    async OnBeforeHideAsync()
    {

        this.OpenParam.FadeBeforeHide && (ControllerHolder_1.ControllerHolder.ComicController.IsFadeBeforeHide = !1, await ControllerHolder_1.ControllerHolder.LevelLoadingController.WaitOpenLoading(0, 3, "ComicView_OnBeforeHide"))
    }
}
exports.ComicView = ComicView;
//# sourceMappingURL=ComicView.js.map
