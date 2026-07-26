"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QuickHackBuffItem = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../Core/Audio/AudioSystem");
Time_1 = require("../../../../Core/Common/Time");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
GlobalData_1 = require("../../../GlobalData");
QuickHackDefine_1 = require("../../QuickHack/QuickHackDefine");
BattleUiControl_1 = require("../BattleUiControl");
BuffItemBase_1 = require("./BuffItemBase");
ACTIVATE_FILL_TIME = 200;
class QuickHackBuffItem extends BuffItemBase_1.BuffItemBase
{
    constructor(t)
    {
        super();
        this.bst = void 0;
        this.Rzd = void 0;
        this.fo0 = void 0;
        this.HD0 = void 0;
        this.Bst = -0;
        this.Co0 = 0;
        this.KL0 = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE;
        this.to0 = () =>
        {
            this.QL0()
        };
        t = BattleUiControl_1.BattleUiControl.Pool.GetQuickHackBuffItem(t);
        this.CreateThenShowByActor(t)
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UITexture], [2, UE.UITexture], [3, UE.UITexture]]
    }
    OnStart()
    {
        this.Rzd = this.GetTexture(1);
        this.Rzd.SetFillAmount(0);
        this.fo0 = this.GetTexture(2);
        this.HD0 = this.GetTexture(3);
        this.HD0.SetFillAmount(0)
    }
    Activate(t, i, e, s)
    {
        GlobalData_1.GlobalData.IsPlayInEditor && this.RootActor?.SetActorLabel("quickHackBuffItem_" + t.Id);
        this.bst = i, e ? (this.Co0 = Time_1.Time.Now + ACTIVATE_FILL_TIME; this.Fst(0); this.XL0()) : (this.Co0 = 0; e = i && 0 < i.Duration ? i.GetRemainDuration() / i.Duration : 1; this.Fst(e));
        this.SetUiActive(!0);
        i = t.Path;
        this.fo0.SetUIActive(!1);
        this.SetTextureByPath(i; this.fo0, void 0; t =>
        {
            t && this.fo0?.SetUIActive(!0)
        });
        this.HD0.SetUIActive(!1);
        this.SetTextureByPath(i; this.HD0, void 0; t =>
        {
            t && this.HD0?.SetUIActive(!0)
        })
    }
    Tick(t)
    {
        0 < this.Co0 ? this.po0() : this.bst && 0 < this.bst.Duration && this.Fst(this.bst.GetRemainDuration() / this.bst.Duration)
    }
    po0()
    {
        var t = Time_1.Time.Now;
        t = 1 - (this.Co0 - t) / ACTIVATE_FILL_TIME;
        1 <= t ? (this.Fst(1); this.Co0 = 0; this.QL0(), AudioSystem_1.AudioSystem.PostEvent(QuickHackDefine_1.QUICK_HACK_AUDIO_BATTLE_MARKS_FINISH)) : this.Fst(t)
    }
    Fst(t)
    {
        t !== this.Bst && (this.Bst = t; this.Rzd?.SetFillAmount(t); this.HD0?.SetFillAmount(t))
    }
    TickHiding(t)
    {
        return 0 < this.Co0 ? (this.po0(), !0) : (this.SetUiActive(!1), !1)
    }
    Deactivate()
    {
        this.SetUiActive(!1);
        this.Co0 = 0
    }
    DeactivateWithCloseAnim()
    {}
    DestroyOverride()
    {
        return this.RootActor && BattleUiControl_1.BattleUiControl.Pool.RecycleQuickHackBuffItem(this.RootActor), !0
    }
    XL0()
    {
        var t;
        this.KL0 === AudioSystem_1.INVALID_AUDIO_EVENT_VALUE && (t = AudioSystem_1.AudioSystem.PostEvent(QuickHackDefine_1.QUICK_HACK_AUDIO_BATTLE_MARKS_LOOP)) !== AudioSystem_1.INVALID_AUDIO_EVENT_VALUE && (this.KL0 = t, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnQuickHackClose; this.to0))
    }
    QL0()
    {
        this.KL0 !== AudioSystem_1.INVALID_AUDIO_EVENT_VALUE && (AudioSystem_1.AudioSystem.ExecuteAction(this.KL0, 0); this.KL0 = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnQuickHackClose; this.to0))
    }
}
exports.QuickHackBuffItem = QuickHackBuffItem;
//# sourceMappingURL=QuickHackBuffItem.js.map
