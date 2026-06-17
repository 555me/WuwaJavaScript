"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PhantomArenaBattleSkillTips = void 0;
const UE = require("ue");
TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
UiSequencePlayer_1 = require("../../../../../Ui/Base/UiSequencePlayer");
LguiEventSystemManager_1 = require("../../../../../Ui/LguiEventSystem/LguiEventSystemManager");
LguiUtil_1 = require("../../../../Util/LguiUtil");
class PhantomArenaBattleSkillTips extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.Sequence = void 0;
        this.IsInActive = !1;
        this.TimerHandle = void 0;
        this.Nno = e =>
        {

            "Close" === e && this.SetActive(!1)
        };
        this.Bgf = () =>
        {

            this.RootItem ? LguiEventSystemManager_1.LguiEventSystemManager.GetPointerEventData(0, !0).enterComponentStack.Contains(this.RootItem) || this.dbu() : this.FBd()
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText]]
    }
    OnStart()
    {

        this.Sequence = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem);
        this.Sequence.BindOnEndSequenceEvent(this.Nno)
    }
    OnBeforeDestroy()
    {

        this.Sequence.Clear();
        this.FBd()
    }
    QNm(e, i, t)
    {

        var s = this.GetOriginalItem();
        s?.SetPivot(new UE.Vector2D(e, i)), s?.SetAnchorHAlign(t), s?.SetAnchorOffset(new UE.Vector2D(0, 0))
    }
    R6f()
    {

        this.FBd();
        this.TimerHandle = TimerSystem_1.GameplayTimerSystem.Forever(() =>
        {

            this.Bgf()
        }, 100)
    }
    FBd()
    {

        this.TimerHandle && (TimerSystem_1.GameplayTimerSystem.Remove(this.TimerHandle); this.TimerHandle = void 0)
    }
    jt_()
    {

        this.FBd();
        this.SetActive(!0);
        this.Sequence.StopPrevSequence(!1, !0);
        this.Sequence.PlaySequence("Start")
    }
    dbu()
    {

        this.FBd();
        this.Sequence.StopPrevSequence(!1, !0);
        this.Sequence.PlaySequence("Close")
    }
    Refresh(e)
    {

        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e.SkillName), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e.SkillDesc, ...e.SkillDescParams)
    }
    SetTipsPosition(e, i)
    {

        this.RootItem?.SetUIParent(e), i ? this.QNm(1, 0, 3) : this.QNm(0, 1, 1)
    }
    SetTipsActive(e)
    {

        this.IsInActive !== e && ((this.IsInActive = e) ? this.jt_() : this.R6f())
    }
}
exports.PhantomArenaBattleSkillTips = PhantomArenaBattleSkillTips;
//# sourceMappingURL=PhantomArenaBattleSkillTips.js.map
