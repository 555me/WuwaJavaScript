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
        this.eJS = void 0;
        this.tJS = void 0;
        this.iJS = [];
        this.rJS = void 0;
        this.oJS = void 0;
        this.nJS = !1;
        this.sJS = () =>
        {
            this.nJS && this.zuM()
        };
        this.aJS = t =>
        {
            if (!(t < 0 || t >= this.iJS.length))
            {
                this.tJS?.SelectGridProxy(t);
                var i = this.iJS[t];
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
        this.hJS = t =>
        {
            if (1 === t)
            {
                for (const i of this.ViewModel.OnRequestHideUi) i();
                this.GetExtendToggle(4)?.SetToggleStateForce(0)
            }
        };
        this.lJS = () =>
        {
            var t = new PhotoDecoItem_1.PhotoDecoItem;
            return t.OnDecoClick = this.aJS, t
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UILoopScrollViewComponent], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIExtendToggle], [5, UE.UIItem], [6, UE.UIText], [7, UE.UIItem], [8, UE.UIText]];
        this.BtnBindInfo = [[4;
this.hJS]]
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
        this.eJS = new PhotoSubTabPanel_1.PhotoSubTabPanel;
        this.eJS.OnSubTabClick = t =>
        {
            this.NzS(t)
        }, await this.eJS.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        this.tJS = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1); this.GetItem(2).GetOwner(); this.lJS), await this.VzS();
        this.ViewModel.OnStickerRemoved.add(this.sJS)
    }
    OnBeforeDestroy()
    {
        this.ViewModel.OnStickerRemoved.delete(this.sJS), super.OnBeforeDestroy()
    }
    async VzS()
    {
        var t = [];
        i = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoTabConfigByType(6);
        if (i)
            for (const o of i.PhotoSubTabList)
            {
                var e = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoSubTabConfigById(o);
                e && t.push(e)
            }
        await this.eJS.RefreshByDataAsync(t, !0), 0 < t.length && this.NzS(t[0], !1)
    }
    NzS(t; i = !0)
    {
        this.eJS?.SelectByKey(t.Id);
        this.SetSubTabId(t.Id, i);
        i = t.Type;
        this.nJS = 2 === i;
        this.GetItem(3)?.SetUIActive(this.nJS);
        this._JS(i)
    }
    async _JS(t)
    {
        t = 1 === t;
        this.iJS = t ? this.uJS() : this.cJS();
        this.tJS.ClearSelectInfo(), await this.tJS.RefreshByDataAsync(this.iJS, !1, !0), t ? this.dJS() : this.mJS()
    }
    dJS()
    {
        var i = this.ViewModel.CurrentFrameId;
        for (let t = 0; t < this.iJS.length; t++)
            if (this.iJS[t].Id === i)
            {
                this.tJS?.SelectGridProxy(t);
                break
            }
    }
    mJS()
    {
        var i = this.ViewModel.CurrentStickerId;
        if (0 < i)
            for (let t = 0; t < this.iJS.length; t++)
                if (this.iJS[t].Id === i) return void this.tJS?.SelectGridProxy(t);
        this.zuM()
    }
    zuM()
    {
        for (let t = 0; t < this.iJS.length; t++)
            if (this.iJS[t].IsDefault) return void this.tJS?.SelectGridProxy(t)
    }
    uJS()
    {
        if (!this.rJS)
        {
            this.rJS = [];
            var t = PhotoFrameAll_1.configPhotoFrameAll.GetConfigList();
            if (t)
                for (const i of t) this.rJS.push(PhotoDecoData_1.PhotoDecoData.FromFrame(i))
        }
        return this.rJS
    }
    cJS()
    {
        if (!this.oJS)
        {
            this.oJS = [];
            var t = PhotoStickerAll_1.configPhotoStickerAll.GetConfigList();
            if (t)
                for (const i of t) this.oJS.push(PhotoDecoData_1.PhotoDecoData.FromSticker(i))
        }
        return this.oJS
    }
}
exports.PhotoDecorationPanel = PhotoDecorationPanel;
//# sourceMappingURL=PhotoDecorationPanel.js.map
