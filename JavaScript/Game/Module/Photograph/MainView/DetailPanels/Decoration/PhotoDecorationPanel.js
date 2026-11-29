"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoDecorationPanel = void 0;
const UE = require("ue");
PhotoFrameAll_1 = require("../../../../../../Core/Define/ConfigQuery/PhotoFrameAll");
PhotoStickerAll_1 = require("../../../../../../Core/Define/ConfigQuery/PhotoStickerAll");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
LoopScrollView_1 = require("../../../../Util/ScrollView/LoopScrollView");
PhotoDetailPanelBase_1 = require("../PhotoDetailPanelBase");
PhotoSubTabPanel_1 = require("../Setting/PhotoSubTabPanel");
PhotoDecoData_1 = require("./PhotoDecoData");
PhotoDecoItem_1 = require("./PhotoDecoItem");
class PhotoDecorationPanel extends PhotoDetailPanelBase_1.PhotoDetailPanelBase
{
    constructor()
    {
        super(...arguments);
        this.DPM = void 0;
        this.APM = void 0;
        this.UPM = [];
        this.BPM = void 0;
        this.xPM = void 0;
        this.kPM = !1;
        this.GPM = () =>
        {
            this.kPM && this.g6M()
        };
        this.OPM = t =>
        {
            if (!(t < 0 || t >= this.UPM.length))
            {
                this.APM?.SelectGridProxy(t);
                var i = this.UPM[t];
                if (2 === i.DecoType)
                {
                    if (i.IsDefault)
                        for (const e of this.ViewModel.OnRequestRemoveSticker) e();
                    else if (i.StickerConfig)
                        for (const o of this.ViewModel.OnRequestCreateSticker) o(i.StickerConfig)
                }
                else 1 === i.DecoType && this.ViewModel.SetFrameId(i.Id)
            }
        };
        this.qPM = t =>
        {
            if (1 === t)
            {
                for (const i of this.ViewModel.OnRequestHideUi) i();
                this.GetExtendToggle(4)?.SetToggleStateForce(0)
            }
        };
        this.FPM = () =>
        {
            var t = new PhotoDecoItem_1.PhotoDecoItem;
            return t.OnDecoClick = this.OPM, t
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UILoopScrollViewComponent], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIExtendToggle], [5, UE.UIItem], [6, UE.UIText], [7, UE.UIItem], [8, UE.UIText]];
        this.BtnBindInfo = [[4;
this.qPM]]
    }
    get TabLockPanelIndex()
    {
        return 5
    }
    get SubTabLockPanelIndex()
    {
        return 7
    }
    async OnBeforeStartAsync()
    {
        this.DPM = new PhotoSubTabPanel_1.PhotoSubTabPanel;
        this.DPM.OnSubTabClick = t =>
        {
            this.pPM(t)
        }, await this.DPM.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        this.APM = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1); this.GetItem(2).GetOwner(); this.FPM), await this.vPM();
        this.ViewModel.OnStickerRemoved.add(this.GPM)
    }
    OnBeforeDestroy()
    {
        this.ViewModel.OnStickerRemoved.delete(this.GPM), super.OnBeforeDestroy()
    }
    async vPM()
    {
        var t = [];
        i = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoTabConfigByType(6);
        if (i)
            for (const o of i.PhotoSubTabList)
            {
                var e = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoSubTabConfigById(o);
                e && t.push(e)
            }
        await this.DPM.RefreshByDataAsync(t, !0), 0 < t.length && this.pPM(t[0], !1)
    }
    pPM(t; i = !0)
    {
        this.DPM?.SelectByKey(t.Id);
        this.SetSubTabId(t.Id, i);
        i = t.Type;
        this.kPM = 2 === i;
        this.GetItem(3)?.SetUIActive(this.kPM);
        this.NPM(i)
    }
    async NPM(t)
    {
        t = 1 === t;
        this.UPM = t ? this.VPM() : this.HPM();
        this.APM.ClearSelectInfo(), await this.APM.RefreshByDataAsync(this.UPM, !1, !0), t ? this.jPM() : this.$PM()
    }
    jPM()
    {
        var i = this.ViewModel.CurrentFrameId;
        for (let t = 0; t < this.UPM.length; t++)
            if (this.UPM[t].Id === i)
            {
                this.APM?.SelectGridProxy(t);
                break
            }
    }
    $PM()
    {
        var i = this.ViewModel.CurrentStickerId;
        if (0 < i)
            for (let t = 0; t < this.UPM.length; t++)
                if (this.UPM[t].Id === i) return void this.APM?.SelectGridProxy(t);
        this.g6M()
    }
    g6M()
    {
        for (let t = 0; t < this.UPM.length; t++)
            if (this.UPM[t].IsDefault) return void this.APM?.SelectGridProxy(t)
    }
    VPM()
    {
        if (!this.BPM)
        {
            this.BPM = [];
            var t = PhotoFrameAll_1.configPhotoFrameAll.GetConfigList();
            if (t)
                for (const i of t) this.BPM.push(PhotoDecoData_1.PhotoDecoData.FromFrame(i))
        }
        return this.BPM
    }
    HPM()
    {
        if (!this.xPM)
        {
            this.xPM = [];
            var t = PhotoStickerAll_1.configPhotoStickerAll.GetConfigList();
            if (t)
                for (const i of t) this.xPM.push(PhotoDecoData_1.PhotoDecoData.FromSticker(i))
        }
        return this.xPM
    }
}
exports.PhotoDecorationPanel = PhotoDecorationPanel;
//# sourceMappingURL=PhotoDecorationPanel.js.map
