"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneUiView = void 0;
const CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Log_1 = require("../../../Core/Common/Log");
UiPanelBase_1 = require("../Base/UiPanelBase");
UiViewSequence_1 = require("../Base/UiViewSequence");
class SceneUiView extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.UiViewSequence = void 0;
        this.LastHide = !1;
        this.Hur = !0;
        this.X6y = !1;
        this.Y6y = void 0;
        this.z6y = void 0
    }
    get FaceCamera()
    {
        return this.X6y
    }
    SetFaceCamera(e)
    {
        this.X6y !== e && !(this.X6y = e) && this.z6y && this.RootItem?.IsValid() && this.RootItem.SetUIWorldRotation(this.z6y)
    }
    AttachToAnchor(e)
    {
        var i = this.GetOriginalActor();
        i?.IsValid() && e?.IsValid() ? (i.K2_AttachToActor(e, void 0, 2, 2, 2, !1); this.z6y = this.GetRootActor()?.K2_GetActorRotation()) : Log_1.Log.CheckError() && Log_1.Log.Error("Scene3dUi", 75, "[SceneUiView.AttachToAnchor]actor无效", ["view";
this.constructor.name])
    }
    UpdateFacing(e, i)
    {
        var t = this.GetRootActor();
        t?.IsValid() && this.RootItem?.IsValid() && (this.z6y || (this.z6y = t.K2_GetActorRotation()); this.Y6y || (this.Y6y = t.K2_GetActorRotation()); this.Y6y.Roll = i - 90; this.Y6y.Pitch = 0; this.Y6y.Yaw = e + 90; this.RootItem.SetUIWorldRotation(this.Y6y))
    }
    OnBeforeCreateImplement()
    {
        this.UiViewSequence = new UiViewSequence_1.UiBehaviorLevelSequence(this);
        this.AddUiBehavior(this.UiViewSequence)
    }
    async OnBeforeShowAsyncImplement()
    {
        await this.OnBeforeShowAsyncImplementImplement()
    }
    async OnBeforeShowAsyncImplementImplement()
    {}
    async OnShowAsyncImplementImplement()
    {
        this.Hur ? (await Promise.all([this.PlaySequenceAsync(this.UiViewSequence.StartSequenceName);
this.OnPlayingStartSequenceAsync()]); this.OnAfterPlayStartSequence(); this.UiViewSequence?.PlaySequencePurely("AutoLoop"); this.Hur = !1) : await this.PlaySequenceAsync(this.UiViewSequence.ShowSequenceName)
    }
    async OnHideAsyncImplementImplement()
    {
        var e;
        this.WaitToDestroy || (this.LastHide ? (this.LastHide = !1; this.OnBeforePlayCloseSequence(); e = this.UiViewSequence?.CloseSequenceName, await Promise.all([e ? this.PlaySequenceAsync(e) : Promise.resolve();
this.OnPlayingCloseSequenceAsync()])) : await Promise.all([this.PlaySequenceAsync(this.UiViewSequence.HideSequenceName);
this.OnPlayingHideSequenceAsync()]))
    }
    async PlaySequenceAsync(e; i = !1; t = void 0)
    {
        var s = new CustomPromise_1.CustomPromise;
        await this.UiViewSequence?.PlaySequenceAsync(e, s, !1, i, t)
    }
    SkipPlayingSequence()
    {
        this.UiViewSequence?.StopPrevSequence(!0, !0)
    }
    async OnPlayingStartSequenceAsync()
    {}
    OnAfterPlayStartSequence()
    {}
    OnBeforePlayCloseSequence()
    {}
    async OnPlayingCloseSequenceAsync()
    {}
    async OnPlayingHideSequenceAsync()
    {}
    GetOpenParamString()
    {
        return "string" == typeof this.OpenParam ? this.OpenParam : void 0
    }
    GetOpenParamMap()
    {
        return this.OpenParam instanceof Map ? this.OpenParam : void 0
    }
}
exports.SceneUiView = SceneUiView;
//# sourceMappingURL=SceneUiView.js.map
