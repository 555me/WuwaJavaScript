"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoguelikeAchieveViewModel = void 0;
class RoguelikeAchieveViewModel
{

    constructor()
    {

        this.InstId = 0;
        this.ArchiveSlotList = [];
        this._e0 = !1;
        this.Oo1 = void 0;
        this.ue0 = -1;
        this.ce0 = !1
    }
    Init(e)
    {

        this.Oo1 = e
    }
    SetViewState(e)
    {

        this.Oo1 = e
    }
    get Mode()
    {

        return this.Oo1.Mode
    }
    get IsArchiveMode()
    {

        return 0 === this.Mode
    }
    get IsUseArchiveMode()
    {

        return 1 === this.Mode
    }
    TempArchiveSaved(e)
    {

        this.IsTempRecordSaved = !0;
        var t = this.GetArchiveBySlotId(e);
        if (t)
        {

            const e = t.ArchiveInfoData.SlotId;
            var i = t.ArchiveInfoData.Index;
            t.ArchiveInfoData = this.TempRecordInfo;
            t.ArchiveInfoData.SlotId = e;
            t.ArchiveInfoData.Index = i
        }
    }
    GetArchiveBySlotId(t)
    {

        return this.ArchiveSlotList.find(e => e.ArchiveInfoData?.SlotId === t)
    }
    get TempRecordInfo()
    {

        return this.Oo1.TempRecordInfo
    }
    get IsTempRecordSaved()
    {

        return this._e0
    }
    set IsTempRecordSaved(e)
    {

        this._e0 = e
    }
    get ShouldShowTempRecord()
    {

        return this.IsArchiveMode && void 0 !== this.TempRecordInfo
    }
    GetArchiveSlot(t)
    {

        return this.ArchiveSlotList.find(e => e.SlotIndex === t)
    }
    GetArchiveInfo(e)
    {

        return this.GetArchiveSlot(e)?.ArchiveInfoData
    }
    get SelectedRecordGridIndex()
    {

        return this.ue0
    }
    set SelectedRecordGridIndex(e)
    {

        this.ue0 = e
    }
    get IsTempRecordSelected()
    {

        return this.ce0
    }
    set IsTempRecordSelected(e)
    {

        this.ce0 = e
    }
    get SelectedArchiveInfoData()
    {

        return this.ce0 ? this.TempRecordInfo : this.SelectedSlotData?.ArchiveInfoData
    }
    get SelectedSlotData()
    {

        if (!(this.ue0 < 0)) return this.ArchiveSlotList[this.ue0]
    }
}
exports.RoguelikeAchieveViewModel = RoguelikeAchieveViewModel;
//# sourceMappingURL=RoguelikeAchieveViewModel.js.map
