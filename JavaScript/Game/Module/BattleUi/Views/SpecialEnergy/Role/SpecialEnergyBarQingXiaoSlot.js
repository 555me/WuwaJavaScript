"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SpecialEnergyBarQingXiaoSlot = void 0;
const UE = require("ue");
CharacterAttributeTypes_1 = require("../../../../../NewWorld/Character/Common/Component/Abilities/CharacterAttributeTypes");
SpecialEnergyBarPercentMachine_1 = require("../SpecialEnergyBarPercentMachine");
SpecialEnergyBarSlot_1 = require("../SpecialEnergyBarSlot");
QIN_ATTR_ID = CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy1;
MAX_QIN_ATTR_ID = CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy1Max;
JIAN_ATTR_ID = CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2;
MAX_JIAN_ATTR_ID = CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2Max;
QIN_SLOT_INDEX = 0;
JIAN_SLOT_INDEX = 1;
class SpecialEnergyBarQingXiaoSlot extends SpecialEnergyBarSlot_1.SpecialEnergyBarSlot
{
    constructor()
    {
        super(...arguments);
        this.QinPercentMachine = new SpecialEnergyBarPercentMachine_1.SpecialEnergyBarPercentMachine;
        this.JianPercentMachine = new SpecialEnergyBarPercentMachine_1.SpecialEnergyBarPercentMachine;
        this.Thp = !1;
        this.PercentCallback = void 0;
        this.BZv = (t, e, i) =>
        {
            this.QinPercentMachine.SetTargetPercent(this.GetQinTargetAttributePercent());
            this.RefreshQinBarPercent()
        };
        this.GZv = (t, e, i) =>
        {
            this.JianPercentMachine.SetTargetPercent(this.GetJianTargetAttributePercent());
            this.RefreshJianBarPercent()
        }
    }
    OnInitData()
    {
        super.OnInitData();
        this.QinPercentMachine.Init(this.GetQinTargetAttributePercent());
        this.JianPercentMachine.Init(this.GetJianTargetAttributePercent())
    }
    GetAttributePercent(t, e)
    {
        t = this.AttributeComponent.GetCurrentValue(t);
        e = this.AttributeComponent.GetCurrentValue(e);
        let i = 0 < e ? t / e : 0;
        return i
    }
    GetQinTargetAttributePercent()
    {
        return this.GetAttributePercent(QIN_ATTR_ID, MAX_QIN_ATTR_ID)
    }
    GetJianTargetAttributePercent()
    {
        return this.GetAttributePercent(JIAN_ATTR_ID, MAX_JIAN_ATTR_ID)
    }
    OnStart()
    {
        this.OverrideColor = !0, super.OnStart();
        this.Yty(QIN_SLOT_INDEX; this.Config.EffectColor; this.Config.PointColorList[QIN_SLOT_INDEX]);
        this.Yty(JIAN_SLOT_INDEX; this.Config.OtherEffectColorList[JIAN_SLOT_INDEX - 1]; this.Config.PointColorList[JIAN_SLOT_INDEX])
    }
    Yty(t, e, i)
    {
        this.SlotItemList[t].SetFullEffectPercent(1);
        this.SlotItemList[t].SetBarColor(UE.Color.FromHex(e));
        this.SlotItemList[t].SetPointColor(UE.Color.FromHex(i))
    }
    AddEvents()
    {
        super.AddEvents();
        this.ListenForAttributeChanged(QIN_ATTR_ID; this.BZv);
        this.ListenForAttributeChanged(MAX_QIN_ATTR_ID; this.BZv);
        this.ListenForAttributeChanged(JIAN_ATTR_ID; this.GZv);
        this.ListenForAttributeChanged(MAX_JIAN_ATTR_ID; this.GZv)
    }
    RefreshQinBarPercent(t = 0)
    {
        var e = this.QinPercentMachine.GetCurPercent();
        i = this.GetKeyEnable();
        this.SlotItemList[QIN_SLOT_INDEX].UpdatePercent(e, i);
        this.PercentCallback?.(QIN_SLOT_INDEX, e)
    }
    RefreshJianBarPercent(t = 0)
    {
        var e = this.JianPercentMachine.GetCurPercent();
        i = this.GetKeyEnable();
        this.SlotItemList[JIAN_SLOT_INDEX].UpdatePercent(e, i);
        this.PercentCallback?.(JIAN_SLOT_INDEX, e)
    }
    RefreshBarPercent(t = !1)
    {
        var e = this.GetKeyEnable();
        this.KeyItem?.RefreshKeyEnable(e, t);
        this.RefreshQinBarPercent(t);
        this.RefreshJianBarPercent(t)
    }
    SetKeyEnable(t)
    {
        this.Thp !== t && (this.Thp = t; this.KeyItem?.RefreshKeyEnable(t, !1); this.RefreshBarPercent())
    }
    GetKeyEnable()
    {
        return this.Thp
    }
    Tick(t)
    {
        super.Tick(t);
        this.QinPercentMachine.Update(t) && this.RefreshQinBarPercent();
        this.JianPercentMachine.Update(t) && this.RefreshJianBarPercent()
    }
}
exports.SpecialEnergyBarQingXiaoSlot = SpecialEnergyBarQingXiaoSlot;
//# sourceMappingURL=SpecialEnergyBarQingXiaoSlot.js.map
