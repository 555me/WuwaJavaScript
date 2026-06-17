"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configPhantomOneKeyEquipById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    PhantomOneKeyEquip_1 = require("../Config/PhantomOneKeyEquip"),
    DB = "db_visionrecommend.db",
    FILE = "h.幻象推荐.xlsx",
    TABLE = "PhantomOneKeyEquip",
    COMMAND = "select BinData from `PhantomOneKeyEquip` where Id=?",
    KEY_PREFIX = "PhantomOneKeyEquipById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configPhantomOneKeyEquipById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configPhantomOneKeyEquipById.GetConfig"),
    CONFIG_STAT_PREFIX = "configPhantomOneKeyEquipById.GetConfig(";
exports.configPhantomOneKeyEquipById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (n, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var e = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${n})`),
            i = (e?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i) {
            if (o) {
                var t = KEY_PREFIX + `#${n})`;
                const C = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (C) return e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), C
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", n])) {
                t = void 0;
                if ([i, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", n]), i) {
                    const C = PhantomOneKeyEquip_1.PhantomOneKeyEquip.getRootAsPhantomOneKeyEquip(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(t.buffer)));
                    return o && (i = KEY_PREFIX + `#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, C)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), e?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=PhantomOneKeyEquipById.js.map
