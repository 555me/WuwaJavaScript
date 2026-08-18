"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GuqinSubModel = void 0;
const AudioSystem_1 = require("../../../Core/Audio/AudioSystem");
Log_1 = require("../../../Core/Common/Log");
MusicalInstrumentConfigById_1 = require("../../../Core/Define/ConfigQuery/MusicalInstrumentConfigById");
MusicalInstrumentSubModel_1 = require("./MusicalInstrumentSubModel");
GUQIN_CONFIG_ID = 800001;
class GuqinSubModel extends MusicalInstrumentSubModel_1.MusicalInstrumentSubModel
{
    constructor()
    {
        super(...arguments);
        this.pK = []
    }
    GetType()
    {
        return 0
    }
    OnRegister()
    {
        var e = MusicalInstrumentConfigById_1.configMusicalInstrumentConfigById.GetConfig(GUQIN_CONFIG_ID);
        if (e)
        {
            var e = JSON.parse(e.KeyConfigs);
            u = e.Grids;
            o = e.BoardSize;
            for (let t = 0; t < o.Y; t++)
            {
                var n = [];
                for (let e = 0; e < o.X; e++)
                {
                    var r = u[t * o.X + e];
                    n.push(
                    {
                        FundamentalToneAudioEvent: (0, AudioSystem_1.parseAudioEventPath)(r.FundamentalToneAssetPath),
                        OverToneAudioEvent: (0, AudioSystem_1.parseAudioEventPath)(r.OverToneAssetPath),
                        KeyIconPath: r.TextureAssetPath
                    })
                }
                this.pK.push(n)
            }
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("MusicalInstrument", 88, "古琴玩法:获取古琴配置失败")
    }
    GetKeyConfig(e, t)
    {
        if (!(e < 0 || e >= this.pK.length || t < 0 || t >= this.pK[e].length)) return this.pK[e][t];
        Log_1.Log.CheckError() && Log_1.Log.Error("MusicalInstrument", 88, "古琴玩法:获取古琴按键配置数组越界", ["rowIndex", e], ["columnIndex", t])
    }
    OnClear()
    {
        this.pK.length = 0
    }
}
exports.GuqinSubModel = GuqinSubModel;
//# sourceMappingURL=GuqinSubModel.js.map
