"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HeadIconEnergyBarFuLuoLuo = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
BattleUiTweenAnimPlayer_1 = require("../BattleUiTweenAnimPlayer");
HeadIconEnergyBarBase_1 = require("./HeadIconEnergyBarBase");
SPECIAL_ENERGY_COUNT = 6;
burstTag = -968551115;
NOTE_ITEM_PATH = "/Game/Aki/UI/UIResources/UiFight/Prefabs/EnergyBar/UiItem_BarFuLuoLuoAPoint.UiItem_BarFuLuoLuoAPoint";
class HeadIconEnergyBarFuLuoLuo extends HeadIconEnergyBarBase_1.HeadIconEnergyBarBase
{

    constructor()
    {

        super(...arguments);
        this.Wdt = [];
        this.Aju = [];
        this.ewu = [];
        this.Ycd = 0;
        this.xju = !1;
        this.zcd = !0;
        this.qju = (t, e) =>
        {

            this.Gju(e);
            this.ktl()
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {

        var e = [];
        for (let t = 0; t < SPECIAL_ENERGY_COUNT; t++)
        {

            var s = this.GetItem(0 + t);
            i = (this.Wdt.push(s), new HeadIconEnergyBarFuLuoLuoNoteItem);
            this.Aju.push(i), e.push(i.CreateThenShowByPathAsync(NOTE_ITEM_PATH, s))
        }
        await Promise.all(e)
    }
    OnStart()
    {}
    Tick(t)
    {}
    OnBeforeShow()
    {

        super.OnBeforeShow();
        this.Gju(!!this.TagComponent?.HasTag(burstTag));
        this.fvt();
        this.ktl()
    }
    AddEvents()
    {

        super.AddEvents();
        this.ListenForTagAddOrRemoveChanged(burstTag; this.qju)
    }
    RemoveEvents()
    {

        super.RemoveEvents();
        this.RemoveListenTagAddOrRemove(burstTag)
    }
    OnAttributeChanged()
    {

        this.fvt();
        this.ktl()
    }
    fvt()
    {

        var t = this.AttributeComponent.GetCurrentValue(this.AttributeId);
        t !== this.Ycd && (this.Ycd = t; this.zcd = !0)
    }
    Gju(t)
    {

        this.xju !== t && (this.xju = t; this.zcd = !0)
    }
    ktl()
    {

        this.zcd && (this.Vju(); this.zcd = !1)
    }
    Vju()
    {

        for (let t = this.ewu.length = 0; t < SPECIAL_ENERGY_COUNT; t++)
        {

            var e = 2 * (SPECIAL_ENERGY_COUNT - t - 1);
            e = (this.Ycd & 3 << e) >> e;
            (this.xju || 0 < e) && this.ewu.push(e)
        }
        for (let t = 0; t < this.Aju.length; t++)
        {

            var s = this.Aju[t];
            i = this.ewu[t] ?? 0;
            s.SetEnergyType(i)
        }
    }
}
exports.HeadIconEnergyBarFuLuoLuo = HeadIconEnergyBarFuLuoLuo;
class HeadIconEnergyBarFuLuoLuoNoteItem extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.x5e = [];
        this.TweenAnimPlayer = void 0;
        this.Wju = -1;
        this.Jcd = !1
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem]]
    }
    OnStart()
    {

        super.OnStart();
        this.x5e.push(this.GetItem(0));
        this.x5e.push(this.GetItem(1));
        this.x5e.push(this.GetItem(2));
        for (const t of this.x5e) t.SetUIActive(!1);
        this.InitTweenAnim(3);
        this.InitTweenAnim(4)
    }
    SetEnergyType(e)
    {

        if (e !== this.Wju)
        {

            var s = this.Wju;
            t = (this.Wju = e, (-1 === s || 0 === s) && 0 !== e);
            i = -1 !== s && 0 !== s && 0 === e;
            for (let t = 0; t < this.x5e.length; t++)
            {

                var r = this.x5e[t];
                i && s === t + 1 ? r.SetUIActive(!0) : r.SetUIActive(e === t + 1)
            }
            t ? (this.Jcd && this.PlayTweenAnim(3); this.Jcd = !1) : i && (this.PlayTweenAnim(4); this.Jcd = !0)
        }
    }
    InitTweenAnim(t)
    {

        this.TweenAnimPlayer || (this.TweenAnimPlayer = new BattleUiTweenAnimPlayer_1.BattleUiTweenAnimPlayer);
        this.TweenAnimPlayer.InitTweenAnim(t; this.GetItem(t))
    }
    PlayTweenAnim(t)
    {

        this.TweenAnimPlayer?.PlayTweenAnim(t)
    }
    StopTweenAnim(t)
    {

        this.TweenAnimPlayer?.StopTweenAnim(t)
    }
    ClearAllTweenAnim()
    {

        this.TweenAnimPlayer?.Clear()
    }
}
//# sourceMappingURL=HeadIconEnergyBarFuLuoLuo.js.map
