"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseBdQualityViewModel = void 0;
class TrapDefenseBdQualityViewModel
{

    constructor()
    {

        this.Model = void 0;
        this.CurSelectBdData = void 0;
        this.CurSelectBdBuffData = void 0;
        this.IsNewQualityMode = !1;
        this.ShowQuality = 5
    }
    static Create(e)
    {

        var t = new TrapDefenseBdQualityViewModel;
        return t.Model = e, t
    }
    SetCurSelectBdData(e)
    {

        this.CurSelectBdData = e
    }
    SetCurSelectBdBuffData(e)
    {

        this.CurSelectBdBuffData = e
    }
    SetNewQualityMode(e)
    {

        this.IsNewQualityMode = e
    }
    SetShowQuality(e)
    {

        this.ShowQuality = e ?? this.ShowQuality
    }
    OnViewClose()
    {

        this.CurSelectBdData = void 0;
        this.CurSelectBdBuffData = void 0
    }
}
exports.TrapDefenseBdQualityViewModel = TrapDefenseBdQualityViewModel;
//# sourceMappingURL=TrapDefenseBdQualityViewModel.js.map
