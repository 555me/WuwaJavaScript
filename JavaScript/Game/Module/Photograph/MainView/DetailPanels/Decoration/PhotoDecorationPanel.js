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
        this.TgM = void 0;
        this.RgM = void 0;
        this.wgM = [];
        this.LgM = void 0;
        this.PgM = void 0;
        this.bgM = !1;
        this.DgM = () =>
        {
            this.bgM && this.ObM()
        };
        this.AgM = t =>
        {
            if (!(t < 0 || t >= this.wgM.length))
            {
                this.RgM?.SelectGridProxy(t);
                var i = this.wgM[t];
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
        this.UgM = t =>
        {
            if (1 === t)
            {
                for (const i of this.ViewModel.OnRequestHideUi) i();
                this.GetExtendToggle(4)?.SetToggleStateForce(0)
            }
        };
        this.BgM = () =>
        {
            var t = new PhotoDecoItem_1.PhotoDecoItem;
            return t.OnDecoClick = this.AgM, t
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UILoopScrollViewComponent], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIExtendToggle], [5, UE.UIItem], [6, UE.UIText], [7, UE.UIItem], [8, UE.UIText]];
        this.BtnBindInfo = [[4;
this.UgM]]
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
        this.TgM = new PhotoSubTabPanel_1.PhotoSubTabPanel;
        this.TgM.OnSubTabClick = t =>
        {
            this.cgM(t)
        }, await this.TgM.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        this.RgM = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1); this.GetItem(2).GetOwner(); this.BgM), await this.dgM();
        this.ViewModel.OnStickerRemoved.add(this.DgM)
    }
    OnBeforeDestroy()
    {
        this.ViewModel.OnStickerRemoved.delete(this.DgM), super.OnBeforeDestroy()
    }
    async dgM()
    {
        var t = [];
        i = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoTabConfigByType(6);
        if (i)
            for (const o of i.PhotoSubTabList)
            {
                var e = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoSubTabConfigById(o);
                e && t.push(e)
            }
        await this.TgM.RefreshByDataAsync(t, !0), 0 < t.length && this.cgM(t[0], !1)
    }
    cgM(t; i = !0)
    {
        this.TgM?.SelectByKey(t.Id);
        this.SetSubTabId(t.Id, i);
        i = t.Type;
        this.bgM = 2 === i;
        this.GetItem(3)?.SetUIActive(this.bgM);
        this.xgM(i)
    }
    async xgM(t)
    {
        t = 1 === t;
        this.wgM = t ? this.kgM() : this.GgM();
        this.RgM.ClearSelectInfo(), await this.RgM.RefreshByDataAsync(this.wgM, !1, !0), t ? this.OgM() : this.qgM()
    }
    OgM()
    {
        var i = this.ViewModel.CurrentFrameId;
        for (let t = 0; t < this.wgM.length; t++)
            if (this.wgM[t].Id === i)
            {
                this.RgM?.SelectGridProxy(t);
                break
            }
    }
    qgM()
    {
        var i = this.ViewModel.CurrentStickerId;
        if (0 < i)
            for (let t = 0; t < this.wgM.length; t++)
                if (this.wgM[t].Id === i) return void this.RgM?.SelectGridProxy(t);
        this.ObM()
    }
    ObM()
    {
        for (let t = 0; t < this.wgM.length; t++)
            if (this.wgM[t].IsDefault) return void this.RgM?.SelectGridProxy(t)
    }
    kgM()
    {
        if (!this.LgM)
        {
            this.LgM = [];
            var t = PhotoFrameAll_1.configPhotoFrameAll.GetConfigList();
            if (t)
                for (const i of t) this.LgM.push(PhotoDecoData_1.PhotoDecoData.FromFrame(i))
        }
        return this.LgM
    }
    GgM()
    {
        if (!this.PgM)
        {
            this.PgM = [];
            var t = PhotoStickerAll_1.configPhotoStickerAll.GetConfigList();
            if (t)
                for (const i of t) this.PgM.push(PhotoDecoData_1.PhotoDecoData.FromSticker(i))
        }
        return this.PgM
    }
}
exports.PhotoDecorationPanel = PhotoDecorationPanel;
//# sourceMappingURL=PhotoDecorationPanel.js.map
