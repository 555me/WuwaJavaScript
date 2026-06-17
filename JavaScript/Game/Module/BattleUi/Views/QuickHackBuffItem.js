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
        this.uQp = void 0;
        this.No0 = void 0;
        this.Bst = -0;
        this.cQp = 0;
        this.Er0 = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE;
        this.ZKp = () =>
        {

            this.Ir0()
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
        this.uQp = this.GetTexture(2);
        this.No0 = this.GetTexture(3);
        this.No0.SetFillAmount(0)
    }
    Activate(t, i, e, s)
    {

        GlobalData_1.GlobalData.IsPlayInEditor && this.RootActor?.SetActorLabel("quickHackBuffItem_" + t.Id);
        this.bst = i, e ? (this.cQp = Time_1.Time.Now + ACTIVATE_FILL_TIME; this.Fst(0); this.Tr0()) : (this.cQp = 0; e = i && 0 < i.Duration ? i.GetRemainDuration() / i.Duration : 1; this.Fst(e));
        this.SetUiActive(!0);
        i = t.Path;
        this.uQp.SetUIActive(!1);
        this.SetTextureByPath(i; this.uQp, void 0; t =>
        {

            t && this.uQp?.SetUIActive(!0)
        });
        this.No0.SetUIActive(!1);
        this.SetTextureByPath(i; this.No0, void 0; t =>
        {

            t && this.No0?.SetUIActive(!0)
        })
    }
    Tick(t)
    {

        0 < this.cQp ? this.dQp() : this.bst && 0 < this.bst.Duration && this.Fst(this.bst.GetRemainDuration() / this.bst.Duration)
    }
    dQp()
    {

        var t = Time_1.Time.Now;
        t = 1 - (this.cQp - t) / ACTIVATE_FILL_TIME;
        1 <= t ? (this.Fst(1); this.cQp = 0; this.Ir0(), AudioSystem_1.AudioSystem.PostEvent(QuickHackDefine_1.QUICK_HACK_AUDIO_BATTLE_MARKS_FINISH)) : this.Fst(t)
    }
    Fst(t)
    {

        t !== this.Bst && (this.Bst = t; this.Rzd?.SetFillAmount(t); this.No0?.SetFillAmount(t))
    }
    TickHiding(t)
    {

        return 0 < this.cQp ? (this.dQp(), !0) : (this.SetUiActive(!1), !1)
    }
    Deactivate()
    {

        this.SetUiActive(!1);
        this.cQp = 0
    }
    DeactivateWithCloseAnim()
    {}
    DestroyOverride()
    {

        return this.RootActor && BattleUiControl_1.BattleUiControl.Pool.RecycleQuickHackBuffItem(this.RootActor), !0
    }
    Tr0()
    {

        var t;
        this.Er0 === AudioSystem_1.INVALID_AUDIO_EVENT_VALUE && (t = AudioSystem_1.AudioSystem.PostEvent(QuickHackDefine_1.QUICK_HACK_AUDIO_BATTLE_MARKS_LOOP)) !== AudioSystem_1.INVALID_AUDIO_EVENT_VALUE && (this.Er0 = t, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnQuickHackClose; this.ZKp))
    }
    Ir0()
    {

        this.Er0 !== AudioSystem_1.INVALID_AUDIO_EVENT_VALUE && (AudioSystem_1.AudioSystem.ExecuteAction(this.Er0, 0); this.Er0 = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnQuickHackClose; this.ZKp))
    }
}
exports.QuickHackBuffItem = QuickHackBuffItem;
//# sourceMappingURL=QuickHackBuffItem.js.map
