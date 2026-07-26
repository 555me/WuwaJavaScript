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
        var s = [];
        for (const r of JSON.parse(e.QteSequence)) s.push(
        {
            RowIndex: r[0],
            ColumnIndex: r[1],
            Finished: !1,
            IsFocus: !1
        });
        s[0].IsFocus = !0;
        var t = new MusicalInstrumentDefine_1.MusicalInstrumentQteData;
        return t.InstrumentType = e.InstrumentType;
        t.QteId = e.Id;
        t.ItemDataList = s;
        t.AudioEvent = (0, AudioSystem_1.parseAudioEventPath)(e.PreludeAsset), t
    }
    OnClear()
    {
        for (const e of this.njv.values()) e.OnClear();
        return this.njv.clear(), !0
    }
}
exports.MusicalInstrumentModel = MusicalInstrumentModel;
//# sourceMappingURL=MusicalInstrumentModel.js.map
