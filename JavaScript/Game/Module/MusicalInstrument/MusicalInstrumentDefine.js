"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GUQIN_ITEM_ID = exports.musicalInstrumentSubControllerCreators = exports.MusicalInstrumentQteData = void 0;
const GuqinSubController_1 = require("./GuqinSubController");
class MusicalInstrumentQteData
{
    constructor()
    {
        this.InstrumentType = 0;
        this.QteId = 0;
        this.ItemDataList = void 0;
        this.AudioEvent = void 0;
        this.FinishCallback = void 0
    }
}
exports.MusicalInstrumentQteData = MusicalInstrumentQteData;
exports.musicalInstrumentSubControllerCreators = {
    [0]: () => new GuqinSubController_1.GuqinSubController
};
exports.GUQIN_ITEM_ID = 80700051;
//# sourceMappingURL=MusicalInstrumentDefine.js.map
