"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DamageViewData = void 0;
const UE = require("ue");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
class DamageViewData
{

    constructor()
    {

        this.ConfigId = 0;
        this.DamageTextConfig = void 0;
        this.MinRandomOffsetX = 0;
        this.MinRandomOffsetY = 0;
        this.MaxRandomOffsetX = 0;
        this.MaxRandomOffsetY = 0;
        this.TextColor = void 0;
        this.CriticalTextColor = void 0;
        this.StrokeColor = void 0;
        this.CriticalStrokeColor = void 0;
        this.CriticalNiagaraPath = "";
        this.CriticalNiagaraId = -1
    }
    Initialize(t)
    {

        this.ConfigId = t.Id;
        this.DamageTextConfig = t;
        this.CriticalNiagaraPath = t.CritNiagaraPath;
        this.MinRandomOffsetX = t.MinDeviationX;
        this.MinRandomOffsetY = t.MinDeviationY;
        this.MaxRandomOffsetX = t.MaxDeviationX;
        this.MaxRandomOffsetY = t.MaxDeviationX;
        this.TextColor = UE.Color.FromHex(t.TextColor);
        this.CriticalTextColor = UE.Color.FromHex(t.CritTextColor);
        this.StrokeColor = UE.Color.FromHex(t.StrokeColor);
        this.CriticalStrokeColor = UE.Color.FromHex(t.CritStrokeColor)
    }
    GetConfigId()
    {

        return this.ConfigId
    }
    GetRandomOffsetX()
    {

        return MathUtils_1.MathUtils.GetRandomFloatNumber(this.MinRandomOffsetX; this.MaxRandomOffsetX)
    }
    GetRandomOffsetY()
    {

        return MathUtils_1.MathUtils.GetRandomFloatNumber(this.MinRandomOffsetY; this.MaxRandomOffsetY)
    }
    GetTextColor()
    {

        return this.TextColor
    }
    GetCriticalTextColor()
    {

        return this.CriticalTextColor
    }
    GetStrokeColor()
    {

        return this.StrokeColor
    }
    GetCriticalStrokeColor()
    {

        return this.CriticalStrokeColor
    }
    GetCriticalNiagaraPath()
    {

        return this.CriticalNiagaraPath
    }
    GetSequencePath(t, i, s)
    {

        return s ? this.DamageTextConfig.DamageTextSequence : t ? i ? this.DamageTextConfig.OwnCriticalDamageSequence : this.DamageTextConfig.OwnDamageSequence : i ? this.DamageTextConfig.MonsterCriticalDamageSequence : this.DamageTextConfig.MonsterDamageSequence
    }
}
exports.DamageViewData = DamageViewData;
//# sourceMappingURL=DamageViewData.js.map
