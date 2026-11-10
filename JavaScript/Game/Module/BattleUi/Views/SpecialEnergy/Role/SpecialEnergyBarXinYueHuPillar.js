"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SpecialEnergyBarXinYueHuPillar = exports.SpecialEnergyBarXinYueHuPillarItem = void 0;
const UE = require("ue");
TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
LguiUtil_1 = require("../../../../Util/LguiUtil");
BattleUiTweenAnimPlayer_1 = require("../../BattleUiTweenAnimPlayer");
PILLAR_NUM = 8;
TIMER_INTERVAL = 20;
class SpecialEnergyBarXinYueHuPillarItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.TweenAnimPlayer = new BattleUiTweenAnimPlayer_1.BattleUiTweenAnimPlayer
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem]]
    }
    OnStart()
    {
        this.InitTweenAnim(2);
        this.InitTweenAnim(3)
    }
    OnBeforeDestroy()
    {
        this.ClearAllTweenAnim(), super.OnBeforeDestroy()
    }
    Reset()
    {
        this.GetItem(0).SetUIActive(!1);
        this.GetItem(1).SetUIActive(!1)
    }
    PlayStart()
    {
        this.StopTweenAnim(3);
        this.GetItem(0).SetUIActive(!0);
        this.GetItem(1).SetUIActive(!1);
        this.PlayTweenAnim(2)
    }
    PlayFull()
    {
        this.StopTweenAnim(2);
        this.GetItem(0).SetUIActive(!1);
        this.GetItem(1).SetUIActive(!0);
        this.PlayTweenAnim(3)
    }
    InitByState(i)
    {
        i ? this.PlayFull() : this.PlayStart()
    }
    InitTweenAnim(i)
    {
        this.TweenAnimPlayer.InitTweenAnim(i; this.GetItem(i))
    }
    PlayTweenAnim(i)
    {
        this.TweenAnimPlayer.PlayTweenAnim(i)
    }
    StopTweenAnim(i)
    {
        this.TweenAnimPlayer.StopTweenAnim(i)
    }
    ClearAllTweenAnim()
    {
        this.TweenAnimPlayer.Clear()
    }
}
exports.SpecialEnergyBarXinYueHuPillarItem = SpecialEnergyBarXinYueHuPillarItem;
class SpecialEnergyBarXinYueHuPillar
{
    constructor()
    {
        this.CBS = [];
        this.pBS = [];
        this.j3 = void 0;
        this.vBS = 0;
        this.yBS = 0;
        this.DLM = void 0;
        this.q7e = i =>
        {
            this.vBS >= this.pBS.length || (this.vBS >= this.yBS && this.pBS[this.vBS].PlayStart(); this.vBS++)
        }
    }
    async InitAsync(t, e, i)
    {
        this.DLM = i;
        this.DLM.SetUIActive(!1);
        var s = e.GetParentAsUIItem();
        this.CBS.push(e);
        for (let i = 0; i < t - 1; i++)
        {
            var h = LguiUtil_1.LguiUtil.DuplicateActor(e.GetOwner(), s).GetComponentByClass(UE.UIItem.StaticClass());
            this.CBS.push(h)
        }
        this.CBS.reverse();
        var r = [];
        for (let i = 0; i < t; i++) this.pBS.push(new SpecialEnergyBarXinYueHuPillarItem);
        for (let i = 0; i < t; i++) r.push(this.pBS[i].CreateThenShowByActorAsync(this.CBS[i].GetOwner()));
        await Promise.all(r)
    }
    Destroy()
    {
        this.cG();
        for (const i of this.pBS) i.Destroy();
        this.pBS.length = 0;
        this.CBS.length = 0;
        this.DLM = void 0
    }
    InitByBarPercent(i)
    {
        this.cG();
        this.DLM?.SetUIActive(i <= 0);
        var t = Math.floor((1 - i) * PILLAR_NUM);
        if (0 < (this.yBS = t))
        {
            for (let i = 0; i < t; i++) this.pBS[i].InitByState(!0);
            for (let i = t; i < this.pBS.length; i++) this.pBS[i].InitByState(!1)
        }
        else
        {
            for (const e of this.pBS) e.Reset();
            this.pBS[0].PlayStart();
            this.vBS = 1;
            this.j3 = TimerSystem_1.TimerSystem.Loop(this.q7e, TIMER_INTERVAL; this.pBS.length - t - 1)
        }
    }
    cG()
    {
        TimerSystem_1.TimerSystem.Has(this.j3) && TimerSystem_1.TimerSystem.Remove(this.j3);
        this.j3 = void 0
    }
    OnBarPercentChanged(i)
    {
        var t = Math.floor((1 - i) * PILLAR_NUM);
        if (t !== this.yBS)
        {
            if (t > this.yBS)
                for (let i = this.yBS; i < t; i++) this.pBS[i].PlayFull();
            else
                for (let i = t; i < this.yBS; i++) this.pBS[i].PlayStart();
            this.yBS = t;
            this.DLM?.SetUIActive(i <= 0)
        }
    }
}
exports.SpecialEnergyBarXinYueHuPillar = SpecialEnergyBarXinYueHuPillar;
//# sourceMappingURL=SpecialEnergyBarXinYueHuPillar.js.map
