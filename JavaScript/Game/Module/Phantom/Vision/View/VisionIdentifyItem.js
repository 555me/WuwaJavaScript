"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VisionIdentifyItem = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    VisionIntensifyView_1 = require("./VisionIntensifyView"),
    NORMALCOLOR = "F9FFFFCC",
    GREENCOLOR = "F7EBA6FF",
    WHITECOLOR = "F9FFFFCC",
    GRAYCOLOR = "F9FFFF66";
class VisionIdentifyItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.THi = "", this.$8i = void 0, this.bPe = void 0, this.DHi = void 0, this.oMt =
            void 0, this.C0t = void 0, this.nqe = () => {
                var e;
                UiManager_1.UiManager.IsViewShow("VisionIntensifyView") ? EventSystem_1.EventSystem.Emit(
                    EventDefine_1.EEventName.OnClickVisionIntensifyItemJump) : this.oMt && ((e =
                        new VisionIntensifyView_1.VisionIntensifyViewPassData)
                    .UniqueId = this.oMt.GetIncrId(), UiManager_1.UiManager.OpenView("VisionIntensifyView",
                        e, () => {
                            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                                .OnClickVisionIntensifyItemJump)
                        }))
            }
    }
    Refresh(e, i, t) {
        e && this.Update(e, e.SourceView)
    }
    GetKey(e, i) {
        return this.GridIndex
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIButtonComponent],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem]
        ], this.BtnBindInfo = [
            [5, this.nqe]
        ]
    }
    OnStart() {
        this.bPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())
    }
    async PlaySequenceAndUpdate(e, i) {
        this.DHi = new CustomPromise_1.CustomPromise, 0 < e ? TimerSystem_1.GameplayTimerSystem.Delay(() => {
            this.bPe?.PlaySequencePurely("Update")
        }, e) : this.bPe?.PlaySequencePurely("Update"), TimerSystem_1.GameplayTimerSystem.Delay(() => {
            this.DHi?.SetResult()
        }, e + i), await this.DHi.Promise;
        e = this.$8i;
        e && (this.UHi(e), this.AHi(e), this.PHi(e), this.qwt(e), this.xHi(e), this.Yo_(this.C0t), this.RHi(e))
    }
    Update(e, i) {
        var t = (this.C0t = e)
            .Data;
        this.THi = i, this.oMt = e.CurrentVisionData, this.$8i = t, e.IfPreCache || (this.UHi(t), this.AHi(t),
            this.PHi(t), this.qwt(t), this.xHi(t), this.Yo_(e), this.RHi(t))
    }
    PHi(e) {
        e = 1 === e.SlotState && this.zDu();
        this.GetButton(5)
            .RootUIComp.SetRaycastTarget(e), this.GetItem(2)
            .SetUIActive(e)
    }
    zDu() {
        var e = 1 === ModelManager_1.ModelManager.PhantomBattleModel.GetVisionLevelUpIdentify();
        return "VisionLevelUpView" === this.THi && !e || "VisionEquipmentView" === this.THi
    }
    Rh(e) {
        let i = "";
        return 0 === e.SlotState ? i = GRAYCOLOR : 1 === e.SlotState ? i = this.wHi() ? GREENCOLOR :
            WHITECOLOR : 3 === e.SlotState ? i = NORMALCOLOR : 2 === e.SlotState ? i = WHITECOLOR : 5 !== e
            .SlotState && 4 !== e.SlotState || (i = GREENCOLOR), i
    }
    RHi(e) {
        e = UE.Color.FromHex(this.Rh(e));
        this.GetText(0)
            .SetColor(e), this.GetText(1)
            .SetColor(e), this.GetItem(2)
            .SetColor(e)
    }
    xHi(e) {
        var e = UE.Color.FromHex(this.Rh(e)),
            i = this.GetItem(7),
            t = i.GetOwner()
            .GetComponentByClass(UE.UISpriteTransition.StaticClass())
            .TransitionInfo,
            t = (t.HighlightedTransition.Color = e, t.NormalTransition.Color = e, t.DisabledTransition.Color =
                e, i.SetColor(e), this.GetItem(8)),
            i = t.GetOwner()
            .GetComponentByClass(UE.UITextTransition.StaticClass())
            .TransitionInfo,
            i = (i.HighlightedTransition.FontColor = e, i.DisabledTransition.FontColor = e, i.NormalTransition
                .FontColor = e, t.SetColor(e), this.GetItem(10)),
            t = i.GetOwner()
            .GetComponentByClass(UE.UISpriteTransition.StaticClass())
            .TransitionInfo;
        t.HighlightedTransition.Color = e, t.DisabledTransition.Color = e, t.NormalTransition.Color = e, i
            .SetColor(e)
    }
    UHi(e) {
        var i = 1 === ModelManager_1.ModelManager.PhantomBattleModel.GetVisionLevelUpIdentify(),
            t = "VisionLevelUpView" === this.THi && i;
        let s = void 0,
            r = void 0;
        switch (e.SlotState) {
            case 0:
                s = t ? "TuneEchoesProject_Warning01" : "LevelUpAndIdentify", r = e.GetUnlockLevel();
                break;
            case 1:
                s = t ? "TuneEchoesProject_Tips01" : "WaitForIdentify";
                break;
            case 3:
                s = e.GetSubPropName();
                break;
            case 2:
                s = t ? "TuneEchoesProject_Warning01" : "LevelUpAndIdentify", r = e.GetUnlockLevel();
                break;
            case 5:
            case 4:
                s = "CurrentIdentifyUnlockText";
                break;
            default:
                s = ""
        }
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), s, r)
    }
    AHi(e) {
        var i = 3 === e.SlotState;
        this.GetText(1)
            .SetUIActive(i), i && this.GetText(1)
            .SetText(e.GetAttributeValueString())
    }
    Yo_(e) {
        this.GetItem(9)
            .SetUIActive(e.NeedHighLight)
    }
    wHi() {
        return "VisionLevelUpView" === this.THi || "VisionEquipmentView" === this.THi
    }
    qwt(e) {
        this.GetItem(3)
            .SetUIActive(1 === e.SlotState && this.wHi())
    }
}
exports.VisionIdentifyItem = VisionIdentifyItem;
//# sourceMappingURL=VisionIdentifyItem.js.map
