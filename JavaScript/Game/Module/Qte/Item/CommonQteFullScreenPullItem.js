"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CommonQteFullScreenPullItem = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
CommonDefine_1 = require("../../../../Core/Define/CommonDefine");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
TouchFingerManager_1 = require("../../../Ui/TouchFinger/TouchFingerManager");
InputMultiKeyItem_1 = require("../../Common/InputKey/InputMultiKeyItem");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
CommonQteDragContext_1 = require("../CommonQte/CommonQteDragContext");
CommonQteItemBase_1 = require("./CommonQteItemBase");
GAMEPAD_ENHANCE_RATE = 1.43;
class CommonQteFullScreenPullItem extends CommonQteItemBase_1.CommonQteItemBase
{
    constructor()
    {
        super(...arguments);
        this.Qtt = void 0;
        this.SPe = void 0;
        this.DZu = 0;
        this.PSm = 0;
        this.ASm = 0;
        this.aXa = 0;
        this.DSm = 0;
        this.WWv = 1;
        this.OZu = void 0;
        this.glm = Vector_1.Vector.Create();
        this.Wad = !1;
        this.Qad = !1;
        this.bzt = !1;
        this.yOm = !1;
        this.lqt = (t, i) =>
        {
            Info_1.Info.IsInGamepad() || (this.glm.Reset(); this.Qad = !1; this.Wad = !1);
            this.ASm = 0
        };
        this.$xt = t =>
        {
            "Start" === t ? this.IsQteEnd || (this.IsQteStart = !0; this.IsQteInteractive = !0; this.SPe?.PlayLevelSequenceByName("Loop"); this.IsMobile) || this.Qtt?.Show() : "Close" === t && this.Destroy()
        };
        this.BZu = (t, i) =>
        {
            this.IsValidInput() && Info_1.Info.IsInGamepad() && (this.glm.X = i; this.Wad = 0 !== i; this.Kad(this.Wad || this.Qad))
        };
        this.kZu = (t, i) =>
        {
            this.IsValidInput() && Info_1.Info.IsInGamepad() && (this.glm.Y = -i; this.Qad = 0 !== i; this.Kad(this.Wad || this.Qad))
        };
        this.JCo = t =>
        {
            this.ASm = this.PSm
        };
        this.LSm = t =>
        {
            this.ASm = 0
        };
        this.w8i = t =>
        {
            this.IsValidInput() && this.HasBindAction && (this.OZu = t.GetLocalPointInPlane(); this.Kad(!0))
        };
        this.B8i = t =>
        {
            this.IsValidInput() && this.HasBindAction && (1 < TouchFingerManager_1.TouchFingerManager.GetTouchFingerCount() ? this.OZu = void 0 : this.OZu && (t = t.GetLocalPointInPlane()) && (this.glm.Y = t.Y - this.OZu.Y; this.glm.X = t.X - this.OZu.X))
        };
        this.b8i = t =>
        {
            this.IsValidInput() && this.HasBindAction && (this.ASm = 0; this.OZu = void 0; this.glm.Reset(); this.Kad(!1))
        }
    }
    OnRegisterComponent()
    {
        super.OnRegisterComponent();
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIDraggableComponent]], Info_1.Info.IsInTouch() || this.ComponentRegisterInfos.push([2, UE.UIItem])
    }
    async OnBeforeStartAsync()
    {
        var t;
        !this.IsMobile && (this.Qtt = new InputMultiKeyItem_1.InputMultiKeyItem; t = this.GetItem(2)) && await this.Qtt?.CreateByActorAsync(t.GetOwner())
    }
    OnStart()
    {
        super.OnStart();
        this.SetUiActive(!1);
        var t = this.GetItem(0);
        t = (this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(t); this.SetAttachRootItem(t); this.SPe.BindSequenceCloseEvent(this.$xt); this.GetDraggable(1));
        t.OnPointerBeginDragCallBack.Bind(this.w8i), t.OnPointerDragCallBack.Bind(this.B8i), t.OnPointerEndDragCallBack.Bind(this.b8i), t.OnPointerDownCallBack.Bind(this.JCo), t.OnPointerUpCallBack.Bind(this.LSm)
    }
    IsContextMatched(t)
    {
        return t instanceof CommonQteDragContext_1.CommonQteDragContext
    }
    OnRefreshActionUi(t)
    {
        this.Qtt?.RefreshByActionOrAxis(
        {
            ActionOrAxisName: t
        });
        this.Qtt?.Show()
    }
    TryApplyQteUiConfig(t)
    {
        t && (this.DZu = t.SlideLength; this.WWv = 1; this.DSm = 1; 3 === t.ViewType || 8 === t.ViewType ? this.DSm = -1 : 2 === t.ViewType ? this.DSm = 1 : 7 === t.ViewType && (this.WWv = 0; this.DSm = 1); this.aXa = t.LerpSpeed / CommonDefine_1.MILLIONSECOND_PER_SECOND; this.yOm = t.CheckByRealTimeInput)
    }
    OnPlayQteStart()
    {
        this.SetUiActive(!0);
        this.SPe?.PlayLevelSequenceByName("Start"), !this.IsMobile && this.IsQteInteractive && this.Qtt?.Show()
    }
    RefreshUiOffset()
    {
        var t;
        this.CommonQteContext && (t = this.CommonQteContext.GetUiConfig()) && (t = t.UIConfig; this.RootItem.SetAnchorAlign(t.AnchorHAlign, t.AnchorVAlign); this.RootItem.SetAnchorOffset(t.AnchorOffset); this.IsAttaching) && this.Reattach(this.CommonQteContext)
    }
    IsUseBaseAction()
    {
        return !1
    }
    OnBindAction()
    {
        ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxisIgnoreLimit("UiScroll2"; this.BZu), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxisIgnoreLimit("UiScroll1"; this.kZu), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange; this.lqt)
    }
    OnUnbindAction()
    {
        ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxisIgnoreLimit("UiScroll2"; this.BZu), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxisIgnoreLimit("UiScroll1"; this.kZu), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange; this.lqt)
    }
    OnHandleQteEnd()
    {
        this.Qtt?.Hide();
        this.SPe?.StopCurrentSequence();
        this.SPe?.PlayLevelSequenceByName("Close")
    }
    Kad(t)
    {
        t !== this.bzt && ((this.bzt = t) ? this.CommonQteContext?.Response() : this.CommonQteContext?.ResponseEnd())
    }
    OnTickQteItem(t)
    {
        var i;
        s = this.glm.HeadingAngle();
        e = this.KWv();
        let h = 0;
        Info_1.Info.IsInGamepad() ? this.aXa < 0 ? (h = e * GAMEPAD_ENHANCE_RATE * this.DSm * this.DZu; this.PSm = h) : ((i = e * this.DSm) <= MathUtils_1.MathUtils.SmallNumber ? this.PSm = MathUtils_1.MathUtils.InterpConstantTo(this.PSm, 0, t; this.aXa) : this.PSm = MathUtils_1.MathUtils.InterpConstantTo(this.PSm; this.DZu, t; this.aXa * i); h = this.PSm) : (h = e * this.DSm + this.ASm, 0 < this.aXa ? this.PSm = MathUtils_1.MathUtils.InterpConstantTo(this.PSm, h, t; this.aXa) : this.PSm = h);
        this.PSm = MathUtils_1.MathUtils.Clamp(this.PSm, 0; this.DZu);
        this.CommonQteContext.SetDraggingInfo(this.PSm, s);
        this.yOm && this.CommonQteContext.CheckDragComplete(h, s) && this.CommonQteContext.SetPreResult(!0)
    }
    KWv()
    {
        return 0 === this.WWv ? this.glm.X : this.glm.Y
    }
}
exports.CommonQteFullScreenPullItem = CommonQteFullScreenPullItem;
//# sourceMappingURL=CommonQteFullScreenPullItem.js.map
