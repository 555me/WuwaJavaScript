"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MusicalInstrumentModel = void 0;
const AudioSystem_1 = require("../../../Core/Audio/AudioSystem");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
GuqinSubModel_1 = require("./GuqinSubModel");
MusicalInstrumentDefine_1 = require("./MusicalInstrumentDefine");
class MusicalInstrumentModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.njv = new Map
    }
    get IsAnyInputRestricted()
    {
        for (const e of this.njv.values())
            if (e.IsInputRestricted) return !0;
        return !1
    }
    OnInit()
    {
        return this.pUr(new GuqinSubModel_1.GuqinSubModel), !0
    }
    pUr(e)
    {
        e.OnRegister();
        this.njv.set(e.GetType(), e)
    }
    GetSubModel(e)
    {
        return this.njv.get(e)
    }
    ParseQteData(e)
    {
        var t = [];
        for (const s of JSON.parse(e.QteSequence)) t.push(
        {
            RowIndex: s[0],
            ColumnIndex: s[1],
            Finished: !1,
            IsFocus: !1
        });
        t[0].IsFocus = !0;
        var r = new MusicalInstrumentDefine_1.MusicalInstrumentQteData;
        return r.InstrumentType = e.InstrumentType;
        r.QteId = e.Id;
        r.ItemDataList = t;
        r.AudioEvent = (0, AudioSystem_1.parseAudioEventPath)(e.PreludeAsset), r
    }
    OnClear()
    {
        for (const e of this.njv.values()) e.OnClear();
        e.IsInputRestricted = !1;
        return this.njv.clear(), !0
    }
}
exports.MusicalInstrumentModel = MusicalInstrumentModel;
//# sourceMappingURL=MusicalInstrumentModel.js.map
